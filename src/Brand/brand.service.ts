import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { BrandRepository } from "src/Repositories";
import slugify from 'slugify'
import { AuthUserType } from "src/Common";


@Injectable()
export class BrandService {
    constructor(private readonly brandRepository:BrandRepository ){}

    async addBrand(body , user:AuthUserType){
        const {name , logo} = body        

        const isNameExists = await this.brandRepository.findOne({name:name.toLowerCase()})
        console.log(isNameExists);
        
        if(isNameExists) throw new BadRequestException("Name already exists")

        const slug = slugify(name , {lower:true , replacement:"_" , trim:true})

        const brand = await
         this.brandRepository.create({name:name.toLowerCase() , logo , slug ,createdById:user.user.id})

         return {brand}
    }

    async getBrand(id){
        const brand = await this.brandRepository.findOne({id});
        if (!brand) throw new BadRequestException('Brand not found');
        return { brand };
    }

    async getAllBrands(){
        return this.brandRepository.findMany();
    }


  async deleteBrand(id: string) {
    const brand = await this.brandRepository.findUnique({id});
    if (!brand) throw new NotFoundException('Brand not found');
    await this.brandRepository.delete({id});
    return { message: 'Brand deleted successfully' };
  }

  
}