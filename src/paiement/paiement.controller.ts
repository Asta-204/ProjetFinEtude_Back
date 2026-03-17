import { Controller, Get, Post, Body, Patch, Param, Delete, Request, UseGuards } from '@nestjs/common';
import { PaiementService } from './paiement.service';
import { CreatePaiementDto } from './dto/create-paiement.dto';
import { UpdatePaiementDto } from './dto/update-paiement.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('paiement')
export class PaiementController {
  constructor(private readonly paiementService: PaiementService) {}
  
  @UseGuards(JwtAuthGuard)
  @Post("")
  create(@Request() req, @Body() createPaiementDto: CreatePaiementDto) {
    const userId = req.user.userId;
    return this.paiementService.create(userId,createPaiementDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get("all")
  findAll() {
    return this.paiementService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get('/paiement/:id')
  findOne(@Param('id') id: string) {
    return this.paiementService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePaiementDto: UpdatePaiementDto) {
    return this.paiementService.update(+id, updatePaiementDto);
  }
  
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.paiementService.remove(+id);
  }
}
