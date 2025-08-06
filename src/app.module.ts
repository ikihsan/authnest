import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { Prismamodule } from './prisma/prisma.module';
import { Prisma } from 'generated/prisma';

@Module({
  imports: [Prismamodule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
