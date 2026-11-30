import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID, Min } from "class-validator"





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
    @IsPositive()
    price?:number


}