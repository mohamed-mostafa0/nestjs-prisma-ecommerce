import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from 'prisma/prisma.module';
import { AuthModule } from './Auth/auth.module';
import { BrandModule } from './Brand/brand.module';
import { GlobalModule } from './Modules/global.module';
import { ProductModule } from './Product/product.module';
import { CategoryModule } from './Category/category.module';

@Module({
  imports: [AuthModule , PrismaModule , BrandModule , GlobalModule , ProductModule , CategoryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
