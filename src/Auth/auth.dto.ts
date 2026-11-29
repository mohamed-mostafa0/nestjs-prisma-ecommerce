import { IsEmail, IsEnum, IsInt, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, Max, Min, MinLength } from "class-validator";
import { UserGender, UserRole } from "prisma/generated/prisma/client";


export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @MinLength(8)
    password: string;

    @IsInt()
    @Min(18)
    @Max(120)
    age: number;

    @IsOptional()
    @IsEnum(UserGender)
    gender?: UserGender;

    @IsPhoneNumber("EG")
    phone: string;
}


export class LoginDto {
  @IsEmail()
  @IsNotEmpty()
  email:string;

  @IsString()
  @IsNotEmpty()
  password:string;
}