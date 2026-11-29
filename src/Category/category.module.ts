import { Module } from "@nestjs/common";
import { CategoryController } from "./category.controller";
import { CategoryRepository } from "src/Repositories/category.repository";
import { CategoryService } from "./category.service";





@Module({
    controllers:[CategoryController],
    providers:[CategoryRepository , CategoryService]
})

export class CategoryModule {}