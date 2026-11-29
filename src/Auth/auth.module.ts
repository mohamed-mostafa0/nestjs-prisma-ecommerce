import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { UserRepository } from "src/Repositories/user.repository";
import { AuthController } from "./auth.controller";
import { TokenService } from "src/Common";
import { JwtService } from "@nestjs/jwt";



@Module({
    controllers:[AuthController],
    providers:[AuthService , UserRepository , TokenService , JwtService],
})

export class AuthModule {}