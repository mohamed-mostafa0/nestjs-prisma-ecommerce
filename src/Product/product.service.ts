import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, Product } from "prisma/generated/prisma/client";
import { ProductRepository } from "src/Repositories/product.repository";
import slugify from "slugify"
import { AuthUserType } from "src/Common";
import { CreateProductDto } from "./product.dto";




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

    async getAllProducts(){
        const products = await this.ProductRepo.findMany()
        return {products}
    }

    async getProductsByCategory(categoryId:string){
        const products = await this.ProductRepo.findMany({where:{categoryId}})
        return {products}
    }
} 