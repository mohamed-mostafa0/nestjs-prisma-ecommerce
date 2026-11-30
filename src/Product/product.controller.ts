import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UploadedFiles, UseInterceptors } from "@nestjs/common";
import { UserRole } from "prisma/generated/prisma/enums";
import { Auth, AuthUser, type AuthUserType } from "src/Common";
import { productService } from "./product.service";
import { CreateProductDto, ProductFilterDto, UpdateStockDto } from "./DTOs";
import { UpdateProductDto } from "./DTOs/updateProduct.dto";
import { ProductImagesInterceptor, productImagesPipe, type ProductImageUpload } from "./product-images";




@Controller("product")
export class productController {
    constructor(private productService:productService){}

    @Post("add")
    @Auth([UserRole.ADMIN])
    @UseInterceptors(ProductImagesInterceptor)
    addProduct(
        @Body() body:CreateProductDto,
        @AuthUser() user:AuthUserType,
        @UploadedFiles(productImagesPipe) images?: ProductImageUpload[]
    ){
        return this.productService.addProduct(body , user, images)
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

    @Delete(":id")
    @Auth([UserRole.ADMIN])
    deleteProduct(
        @Param("id") id:string,
        @AuthUser() user:AuthUserType
    ){
        return this.productService.deleteProduct(id , user)
    }

    @Patch("/restore/:id")
    @Auth([UserRole.ADMIN])
    restoreProduct(
        @Param("id") id:string,
        @AuthUser() user:AuthUserType
    ){
        return this.productService.restoreProduct(id , user)
    }

    @Get("deleted-products")
    @Auth([UserRole.ADMIN])
    getDeletedProducts(
        @AuthUser() user:AuthUserType
    ){
        return this.productService.getDeletedProducts(user)
    }

    @Patch("/stock/:id")
    @Auth([UserRole.ADMIN])
    updateStock(
        @Param("id") id:string,
        @Body() body:UpdateStockDto
    ){
        return this.productService.updateStock(body , id)
    }

    @Patch("/update/:id")
    @Auth([UserRole.ADMIN])
    @UseInterceptors(ProductImagesInterceptor)
    updateProduct(
        @Param("id") id:string,
        @Body() body:UpdateProductDto,
        @AuthUser() user:AuthUserType,
        @UploadedFiles(productImagesPipe) images?: ProductImageUpload[]
    ){
        return this.productService.updateProduct(body , id , user, images)
    }
}
