import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
// import { UpdateReservationDto } from './dto/update-reservation.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('reservation')
export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}

  @UseGuards(JwtAuthGuard)
  @Post("")
  create(@Request() req, @Body() createReservationDto: CreateReservationDto) {
    const userId = req.user.userId;
    return this.reservationService.create(userId, createReservationDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get("all")
  findAll(@Request() req) {
    const userId = req.user.userId;
    return this.reservationService.findAll(userId);
  }
  
  @UseGuards(JwtAuthGuard)
  @Get("count")
  CountAll(@Request() req) {
    const userId = req.user.userId;
    return this.reservationService.CountAll(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reservationService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReservationDto: CreateReservationDto) {
    return this.reservationService.update(id, updateReservationDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.reservationService.remove(id);
    return { message: 'Retirer du panier avec succès' };
  }
}
