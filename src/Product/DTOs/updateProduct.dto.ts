import { Transform } from "class-transformer"
import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID } from "class-validator"





export class UpdateProductDto {
    
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    name?:string

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    description?:string

    @IsOptional()
    @IsUUID()
    brandId?:string

    @IsOptional()
    @IsUUID()
    categoryId?:string

    @IsOptional()
    @IsNumber({maxDecimalPlaces:2})
    @Transform(({ value }) => typeof value === "string" && value.trim() ? Number(value) : value)
    @IsPositive()
    price?:number


}
