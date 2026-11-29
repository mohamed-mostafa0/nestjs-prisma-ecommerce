import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { CategoryService } from "./category.service";
import { Auth, AuthUser, type AuthUserType } from "src/Common";
import { UserRole } from "prisma/generated/prisma/enums";
import {type Category } from "prisma/generated/prisma/client";




@Controller("category")
export class CategoryController {
    constructor(private categoryService:CategoryService){}

    @Post("add")
    @Auth([UserRole.ADMIN])
    addCategory(
        @Body() body:Category,
        @AuthUser() user:AuthUserType
    ){
        return this.categoryService.addCategory(body ,user)
    }

    @Get("all")
    GetAllCategries(){
        return this.categoryService.getAllCategories()
    }

    @Get("/one/:id")
    GetCategory(
        @Param("id") id:string
    ){
        return this.categoryService.getCategory(id)
    }

    @Delete("/:id")
    @Auth([UserRole.ADMIN])
    deleteCategory(
        @Param("id") id:string,
        @AuthUser() user:AuthUserType
    ){
        return this.categoryService.deleteCategory(id , user)
    }
} 