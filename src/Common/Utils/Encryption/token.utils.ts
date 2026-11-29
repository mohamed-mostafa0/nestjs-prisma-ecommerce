import { JwtService, JwtSignOptions, JwtVerifyOptions } from "@nestjs/jwt"


const jwtService = new JwtService()

export const generateToken = (payload:object , options:JwtSignOptions) =>{
    return jwtService.sign(payload , options)
}

export const verifyToken = (token:string , options:JwtVerifyOptions)=>{
    return jwtService.verify(token , options)
}