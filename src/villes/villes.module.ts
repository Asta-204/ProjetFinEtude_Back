import { Module } from '@nestjs/common';
import { VillesService } from './villes.service';
import { VillesController } from './villes.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [VillesController],
  providers: [VillesService, PrismaService],
})
export class VillesModule {}
