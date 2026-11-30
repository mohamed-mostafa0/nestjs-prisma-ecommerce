import { Injectable } from "@nestjs/common";
import { BaseRepository } from "./base.repository";
import { Prisma, Product } from "prisma/generated/prisma/client";
import { PrismaService } from "prisma/prisma.service";


@Injectable()
export class ProductRepository extends BaseRepository<
Product,
Prisma.ProductUncheckedCreateInput,
Prisma.ProductUncheckedUpdateInput,
Prisma.ProductWhereUniqueInput,
Prisma.ProductWhereInput
> {
    constructor(prisma:PrismaService){
        super(prisma.product)
    }

    async softDelete(where:Prisma.ProductWhereUniqueInput){
        return this.update(where , {deletedAt:new Date()})
    }

    async findActive(where?: Prisma.ProductWhereInput) {
        const activeFilter = { deletedAt: null };
        return this.findMany({where: { ...where, ...activeFilter }});
    }

    async restore(where:Prisma.ProductWhereUniqueInput){
        return this.update(where , {deletedAt:null})
    }
}