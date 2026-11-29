import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { UserRepository } from "src/Repositories/user.repository";
import { LoginDto, RegisterDto } from "./auth.dto";
import { compareHash, generateHash } from "src/Common/Utils";
import { TokenService } from "src/Common";




@Injectable()
export class AuthService {
    constructor(
        private readonly userRepo: UserRepository,
        private readonly tokenService:TokenService
    ) { }

    async register(body: RegisterDto) {
        const { firstName, lastName, email, password, age, gender, phone } = body

        const isEmailExist = await this.userRepo.findByEmail(email)
        if (isEmailExist) throw new ConflictException("Email already exist")

        const user = await this.userRepo.create({
            firstName, lastName, email, password: generateHash(password), age, gender, phone
        })

        return user
    }

    async login(body: LoginDto) {
        const { email, password } = body

        const user = await this.userRepo.findByEmail(email)
        if (!user) throw new UnauthorizedException("User Not Found")

        const isPasswordMatch = compareHash(password, user.password)
        if (!isPasswordMatch) throw new UnauthorizedException("Incorrect password")

        const accessToken = this.tokenService.generateToken({ id: user.id }, { secret: process.env.ACCESS_SECRET, expiresIn:"1h"})
        // const refreshToken = generateToken({ id: user.id }, { secret: process.env.REFRESH_SECRET, expiresIn: parseInt(process.env.REFRESH_TOKEN_EXPIRES_TIME as string) })
        return {accessToken}
    }

    
}