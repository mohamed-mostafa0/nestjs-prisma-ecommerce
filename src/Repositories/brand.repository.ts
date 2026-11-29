import { Brand, Prisma } from "prisma/generated/prisma/client";
import { BaseRepository } from "./base.repository";
import { PrismaService } from "prisma/prisma.service";
import { Injectable } from "@nestjs/common";


@Injectable()
export class BrandRepository extends BaseRepository<
Brand,
Prisma.BrandUncheckedCreateInput,
Prisma.BrandUncheckedUpdateInput,
Prisma.BrandWhereUniqueInput,
Prisma.BrandWhereInput
> {
    constructor(prisma:PrismaService){
        super(prisma.brand)
    }
}