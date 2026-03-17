import { Module } from '@nestjs/common';
import { SiteTouristicService } from './site-touristic.service';
import { SiteTouristicController } from './site-touristic.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [SiteTouristicController],
  providers: [SiteTouristicService, PrismaService],
})
export class SiteTouristicModule {}
