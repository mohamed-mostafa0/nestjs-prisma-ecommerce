import { Transform, Type } from "class-transformer";
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID, Max, min, Min } from "class-validator";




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

export enum ProductSortBy {
    PRICE = "price",
    NAME = "name",
    CREATED_AT = "createdAt"
}

export enum SortOrder {
    ASC = "asc",
    DESC = "desc"
}

export class ProductFilterDto {

    @IsOptional()
    @IsString()
    search?:string

    @IsOptional()
    @IsUUID()
    categoryId?:string

    @IsOptional()
    @IsUUID()
    brandId?:string

    @IsOptional()
    @Type(()=>Number)
    @IsNumber()
    @Min(0)
    minPrice?:number


    @IsOptional()
    @Type(()=>Number)
    @IsNumber()
    @Min(0)
    maxPrice?:number

    @IsOptional()
    @IsEnum(ProductSortBy)
    sortBy?:ProductSortBy = ProductSortBy.CREATED_AT

    @IsOptional()
    @IsEnum(SortOrder)
    sortOrder: SortOrder = SortOrder.DESC;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(100)
    limit: number = 20;
}