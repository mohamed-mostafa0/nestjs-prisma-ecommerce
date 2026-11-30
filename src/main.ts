import "dotenv/config";
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { UnifiedResponseInterceptor } from './Common';
import { ValidationPipe } from '@nestjs/common';
import { PrismaExceptionFilter } from './Common/Utils/prisma-exception.utils';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true
    })
);
//   main().catch(error=>{
//     console.error(error.message);
// }).finally(async()=>{
//     prisma.$disconnect();
// })
app.useGlobalFilters(new PrismaExceptionFilter());
app.useGlobalInterceptors(new UnifiedResponseInterceptor())
await app.listen(process.env.PORT ?? 4000 , ()=>{
  console.log(`Application is running on port ${process.env.PORT}`)
})
}
bootstrap();
