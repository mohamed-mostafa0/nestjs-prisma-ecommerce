import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import {type Category } from "prisma/generated/prisma/client";
import { AuthUserType } from "src/Common";
import { CategoryRepository } from "src/Repositories/category.repository";
import slugify from "slugify"



@Injectable()
export class CategoryService {
    constructor(private CategoryRepo:CategoryRepository){}

    async addCategory(body:Category , user:AuthUserType){
        const {description , name} = body

        const isNameExists = await this.CategoryRepo.findOne({name:name.toLowerCase()})
        if(isNameExists) throw new BadRequestException("Name already exists")

        const slug = slugify(name , {lower:true , replacement:"_" , trim:true})

        const category = await this.CategoryRepo.create({name:name.toLowerCase() , slug , description ,createdById:user.user.id})

        return {category}
    }

    async getAllCategories(){
        const categories = await this.CategoryRepo.findMany()
        return {categories}
    }

    async getCategory(id:string){
        const category = await this.CategoryRepo.findOne({id})
        if(!category) throw new NotFoundException("Category is not exist")
        
        return {category}
    }

    async deleteCategory(id:string , user:AuthUserType){
        const category = await this.CategoryRepo.findOne({id})
        if(!category) throw new NotFoundException("Category is not exist")

        if(user.user.id !== category.createdById) throw new UnauthorizedException("You are not authorized")

        await this.CategoryRepo.delete({id})

        return {message:"Category deleted successfully"}
    }
}