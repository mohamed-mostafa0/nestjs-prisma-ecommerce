import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID, min, Min } from "class-validator";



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

    @IsNumber({maxDecimalPlaces:2})
    @IsPositive()
    price:number

    @IsOptional()
    @IsInt()
    @Min(0)
    stock?:number
}