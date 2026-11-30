import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, Product } from "prisma/generated/prisma/client";
import { ProductRepository } from "src/Repositories/product.repository";
import slugify from "slugify"
import { AuthUserType } from "src/Common";
import { CreateProductDto, ProductFilterDto } from "./product.dto";




@Injectable()
export class productService {
    constructor(private ProductRepo:ProductRepository){}

    async addProduct(body:CreateProductDto , user:AuthUserType){
        const { name , description , brandId , categoryId , price , stock} = body

        const isNameExists = await this.ProductRepo.findOne({name})
        if(isNameExists) throw new BadRequestException("Name is already exist")
        
        const slug = slugify(name , {lower:true , replacement:"_" , trim:true})
        
        try{
            const product = await this.ProductRepo.create({
                name , description , createdById:user.user.id , brandId , categoryId , price ,slug , stock:stock??0
            })
            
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
            skip:(page - 1) * 10,
            take:limit,
            // orderBy:[
            //     {sortBy: sortOrder},
            //     {id: "asc"}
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

    async getProductsByCategory(categoryId:string){
        const products = await this.ProductRepo.findMany({where:{categoryId}})
        return {products}
    }
} 