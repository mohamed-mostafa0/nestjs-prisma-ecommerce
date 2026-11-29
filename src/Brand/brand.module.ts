import { Module } from "@nestjs/common";
import { BrandController } from "./brand.controller";
import { BrandRepository } from "src/Repositories";
import { BrandService } from "./brand.service";




@Module({
    controllers:[BrandController],
    providers:[BrandRepository , BrandService]
})

export class BrandModule {}