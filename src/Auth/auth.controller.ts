import { Body, Controller, Get, HttpCode, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto, RegisterDto } from "./auth.dto";
import { Auth, AuthUser } from "src/Common";
import { UserRole, type User } from "prisma/generated/prisma/client";




@Controller("auth")
export class AuthController {
    constructor(private readonly authService:AuthService){}

    @Post("register")
    async register(
        @Body() body:RegisterDto
    ){
        return await this.authService.register(body)
    }

    @Post("login")
    @HttpCode(200)
    async login(
        @Body() body:LoginDto
    ){
        return await this.authService.login(body)
    }

    @Get("profile")
    @Auth([UserRole.USER])
    getProfile(
        @AuthUser() user:User
    ){
        return user
    }
}