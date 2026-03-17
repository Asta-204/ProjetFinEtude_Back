import { Module } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';
import { VehiculeController } from './vehicule.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [VehiculeController],
  providers: [VehiculeService, PrismaService],
})
export class VehiculeModule {}
