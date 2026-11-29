import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { BrandService } from "./brand.service";
import { Auth, AuthUser, type AuthUserType } from "src/Common";
import  { type Brand, UserRole, type User } from "prisma/generated/prisma/client";




@Controller("brand")
export class BrandController {
    constructor(private readonly brandService:BrandService){}

    @Post("add")
    @Auth([UserRole.ADMIN])
    addBrand(
        @Body() body:Brand,
        @AuthUser() user:AuthUserType
    ){
        
        return this.brandService.addBrand(body , user)
    }

    @Get('/one/:id')
    getBrand(
        @Param('id') id: string,
    ) {
        return this.brandService.getBrand(id);
    }

    @Delete(":id")
    @Auth([UserRole.ADMIN])
    deleteBrand(
        @Param("id") id:string
    ){
        return this.brandService.deleteBrand(id)
    }

    @Get("all")
    GetAllBrands(){
        return this.brandService.getAllBrands()
    }
    
}