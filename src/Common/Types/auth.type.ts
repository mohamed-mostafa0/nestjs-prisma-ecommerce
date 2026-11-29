import { User } from "prisma/generated/prisma/client"



export interface TokenPayload {
    id:number,
    [key:string]: any
}

export interface AuthUserType {
    user:User;
    verifiedData:TokenPayload
}