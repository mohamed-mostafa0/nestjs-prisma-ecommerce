import { Body, Controller, Get, Param, ParseUUIDPipe, Post, Query } from "@nestjs/common";
import {type Product } from "prisma/generated/prisma/client";
import { UserRole } from "prisma/generated/prisma/enums";
import { Auth, AuthUser, type AuthUserType } from "src/Common";
import { ProductRepository } from "src/Repositories/product.repository";
import { productService } from "./product.service";
import { CreateProductDto, ProductFilterDto } from "./product.dto";




@Controller("product")
export class productController {
    constructor(private productService:productService){}

    @Post("add")
    @Auth([UserRole.ADMIN])
    addProduct(
        @Body() body:CreateProductDto,
        @AuthUser() user:AuthUserType
    ){
        return this.productService.addProduct(body , user)
    }

    @Get("/one/:id")
    getProduct(
        @Param("id") id:string
    ){
        return this.productService.getProduct(id)
    }

    @Get("/all")
    getAllProducts(
        @Query() filters:ProductFilterDto
    ){
        return this.productService.getAllProducts(filters)
    }

    @Get("by-category/:id")
    getProductsByCategory(
        @Param(":id") id:string
    ){
        return this.productService.getProductsByCategory(id)
    }
}