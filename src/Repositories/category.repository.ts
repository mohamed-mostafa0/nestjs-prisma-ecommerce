import { Injectable } from "@nestjs/common";
import { BaseRepository } from "./base.repository";
import { Category, Prisma } from "prisma/generated/prisma/client";
import { PrismaService } from "prisma/prisma.service";


@Injectable()
export class CategoryRepository extends BaseRepository<
Category,
Prisma.CategoryUncheckedCreateInput,
Prisma.CategoryUncheckedUpdateInput,
Prisma.CategoryWhereUniqueInput,
Prisma.CategoryWhereInput
> {
    constructor(prisma:PrismaService){
        super(prisma.category)
    }
}