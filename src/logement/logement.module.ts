import { Module } from '@nestjs/common';
import { LogementService } from './logement.service';
import { LogementController } from './logement.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [LogementController],
  providers: [LogementService,PrismaService],
})
export class LogementModule {}
