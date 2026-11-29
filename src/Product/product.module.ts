import { Module } from "@nestjs/common";
import { productController } from "./product.controller";
import { productService } from "./product.service";
import { ProductRepository } from "src/Repositories/product.repository";




@Module({
    controllers:[productController],
    providers:[productService , ProductRepository],
})

export class ProductModule{}