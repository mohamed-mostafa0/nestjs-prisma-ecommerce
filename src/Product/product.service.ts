import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { Prisma, Product, UserRole } from "prisma/generated/prisma/client";
import { ProductRepository } from "src/Repositories/product.repository";
import slugify from "slugify"
import { AuthUserType } from "src/Common";
import { CreateProductDto, ProductFilterDto, UpdateStockDto } from "./DTOs";
import { UpdateProductDto } from "./DTOs/updateProduct.dto";
import { saveProductImages, type ProductImageUpload } from "./product-images";




@Injectable()
export class productService {
    constructor(private ProductRepo:ProductRepository){}

    async addProduct(body:CreateProductDto , user:AuthUserType, images: ProductImageUpload[] = []){
        const { name , description , brandId , categoryId , price , stock} = body

        const isNameExists = await this.ProductRepo.findOne({name})
        if(isNameExists) throw new BadRequestException("Name is already exist")
        
        const slug = slugify(name , {lower:true , replacement:"_" , trim:true})
        
        try{
            const product = await saveProductImages(images, (imageUrls) => this.ProductRepo.create({
                name , description , createdById:user.user.id , brandId , categoryId , price ,slug , stock:stock??0, imageUrls
            }))
            
            return {product}
        }catch(err){
            if(err instanceof Prisma.PrismaClientKnownRequestError){
               if(err.code === "P2002"){
                 throw new ConflictException("Product Slug already exists")
               }
               if(err.code === "P2003"){
                throw new BadRequestException("Invalid product relationship")
               }
            }
            throw err
        }
    }

    async getProduct(id:string){
        const product = await this.ProductRepo.findUnique({id , deletedAt:null})
        if(!product) throw new NotFoundException("Product is not found")

        return {product}
    }

    async getAllProducts(filters:ProductFilterDto){
        const {
            search, categoryId, brandId, minPrice, maxPrice,
            sortBy, sortOrder, page, limit } = filters;

        const where:Prisma.ProductWhereInput = {
            deletedAt:null
        }

        if(search){
            where.name = {
                contains:search,
                mode:"insensitive"
            }
        }

        if(categoryId){
            where.categoryId = categoryId
        }

        if(brandId){
            where.brandId = brandId
        } 

        if(minPrice !== undefined || maxPrice !== undefined){
            if(minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice ){
                throw new BadRequestException("Minimum price cannot exceed maximum price")
            }
            where.price = {
                lte:maxPrice,
                gte:minPrice
            }
        }

        const products = await this.ProductRepo.findMany({
            where,
            skip:(page - 1) * limit,
            take:limit,
            // orderBy: [
            //     { [sortBy]: sortOrder },
            //     { id: "asc" }
            // ]
        })

        const total = await this.ProductRepo.count(where)
        console.log(where);
        

        return {
            products,
            pagination:{
                limit,
                page,
                total,
                totalPages:Math.ceil(total / limit)
            }
        }

    }


    async deleteProduct(id:string , user:AuthUserType){
        const product = await this.ProductRepo.findUnique({id})
        
        if(!product) throw new NotFoundException("Product is not found")
        if(product?.createdById !== user.user.id)
             throw new UnauthorizedException("Unauthorized, you do not have the permission to do this action")

        await this.ProductRepo.softDelete({id})
        return {message:"Product deleted successfully (soft)"}
    }

    async restoreProduct(id:string , user:AuthUserType){
        const product = await this.ProductRepo.findUnique({id})
        if(!product) throw new NotFoundException("Product not found")

        if(product?.createdById !== user.user.id) 
            throw new UnauthorizedException("You do not have the permission to do this action")

        if(product.deletedAt === null) return {message:"Product is already active"}

        await this.ProductRepo.restore({id})
        return {message:"Product restored successfully"}
    }

    async getDeletedProducts(user:AuthUserType){
        if(user.user.role !== UserRole.ADMIN) 
            throw new UnauthorizedException("You do not have the permission to do this action")

        const deletedProducts = await this.ProductRepo.findMany({
            where:{deletedAt:{not: null}} ,
            orderBy:{deletedAt:"desc"}
        })
        return {deletedProducts}
    }

    async updateStock(body:UpdateStockDto , id:string){
        const {operation , quantity} = body

        if(!Number.isInteger(quantity) || quantity <= 0) 
            throw new BadRequestException("Invalid quantity")

        const product = await this.ProductRepo.findUnique({id})
        if(!product) throw new NotFoundException("Product not found")

        const where:Prisma.ProductWhereUniqueInput = {
            id , deletedAt:null
        }

        let update:Prisma.ProductUncheckedUpdateInput = {}

        switch(operation){
            case "increase":
                update.stock = {increment:quantity}
                break;
            
            case "decrease":
                where.stock = {gte:quantity},
                update.stock = {decrement:quantity}
                break;
            default:
                throw new BadRequestException("Invalid operation")
        }

         try {
        const product = await this.ProductRepo.update(
            where,
            update
        );

        return { product };

    } catch (err) {
        if (
            err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === "P2025"
        ) {
            throw new ConflictException(
                "Product unavailable or insufficient stock"
            );
        }

        throw err;
    }
    }

    async updateProduct(body:UpdateProductDto , id:string , user:AuthUserType, images: ProductImageUpload[] = []){
        const {brandId ,categoryId,description,name,price} = body
        const product = await this.ProductRepo.findUnique({id})

        if(user.user.role !== UserRole.ADMIN) 
            throw new UnauthorizedException("You do not have permission to do this action")

        let slug = product?.slug
        if(name){
            slug =  slugify(name , {lower:true , replacement:"_" , trim:true})
        }

        const updatedProduct = await saveProductImages(images, (imageUrls) => this.ProductRepo.update(
            {id , deletedAt:null},
            {...body , slug, ...(imageUrls.length > 0 ? { imageUrls: { push: imageUrls } } : {})}
        ))
        return {updatedProduct}
    }
}
