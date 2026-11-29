import { BaseRepository } from "./base.repository";
import { Injectable } from "@nestjs/common";
import { Prisma, User } from "prisma/generated/prisma/client";
import { PrismaService } from "prisma/prisma.service";


@Injectable()
export class UserRepository extends BaseRepository<User ,
Prisma.UserCreateInput,
Prisma.UserUpdateInput,
Prisma.UserWhereUniqueInput,
Prisma.UserWhereInput
>{
    constructor(prisma:PrismaService){
        super(prisma.user)
    }

    findByEmail(email:string){
        return this.delegate.findUnique({where:{email}})
    }
}