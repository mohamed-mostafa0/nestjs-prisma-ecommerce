import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID, Min } from "class-validator"
import { Transform } from "class-transformer"





export class CreateProductDto {
    
    @IsString()
    @IsNotEmpty()
    name:string

    @IsString()
    @IsNotEmpty()
    description:string

    @IsUUID()
    brandId:string

    @IsUUID()
    categoryId:string

    @Transform(({ value }) => typeof value === "string" && value.trim() ? Number(value) : value)
    @IsNumber({maxDecimalPlaces:2})
    @IsPositive()
    price:number

    @IsOptional()
    @Transform(({ value }) => typeof value === "string" && value.trim() ? Number(value) : value)
    @IsInt()
    @Min(0)
    stock?:number
}
