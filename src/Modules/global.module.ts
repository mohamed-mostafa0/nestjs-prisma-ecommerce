import { Global, Module } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TokenService } from "src/Common";
import { UserRepository } from "src/Repositories";




@Global()
@Module({
    providers:[UserRepository , JwtService , TokenService],
    exports:[UserRepository , JwtService , TokenService]
})
export class GlobalModule {}
