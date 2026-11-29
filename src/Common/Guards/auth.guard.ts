import { BadRequestException, CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";
import { TokenService } from "../Services";
import { UserRepository } from "src/Repositories/user.repository";


@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private readonly tokenService:TokenService,
        private readonly userRepo:UserRepository
    ){}

    async canActivate(context: ExecutionContext) {

        const request = context.switchToHttp().getRequest()
        const{headers:{authorization}} = request
        if(!authorization) throw new BadRequestException("Login first")

        const verifiedData = this.tokenService.verifyToken(authorization , {secret:process.env.ACCESS_SECRET})

        const user = await this.userRepo.findUnique({id:verifiedData.id})
        if(!user) throw new BadRequestException("Signup first")

        request.user = {user , verifiedData}
        return true 

    }
}