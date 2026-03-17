import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateReservationDto } from './dto/create-reservation.dto';
// import { UpdateReservationDto } from './dto/update-reservation.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ReservationService {
  constructor(private readonly prisma : PrismaService){}

  async create(userId, createReservationDto: CreateReservationDto) {
    try{
      const {dataReservation, DateTime,villeId,Debut, Fin, nbreTotal} = createReservationDto;
      console.log(nbreTotal);
      
      const createreservation = await this.prisma.reservation.create({
        data: {
          dataReservation: dataReservation,
          DateTime: DateTime,  
          Debut: Debut,
          Fin: Fin,
          nbreTotal: nbreTotal,
          ville :{
            connect : {id: villeId},
          }
        }
      })
      return createreservation;
    }catch (error) {
      console.error('Error creating reservation:', error);
      throw new InternalServerErrorException('Failed to create reservation'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async findAll(id:string) {
    try{

      return await this.prisma.reservation.findMany({
        where:{id:id}
      });
    }catch (error){
      console.log('Error getting all reservation:', error);
      throw new InternalServerErrorException('Failed get all reservation')
      
    }
  } 
  
  async CountAll(id:string) {
    try{

      return await this.prisma.reservation.count({
        where:{id:id}
      });
    }catch (error){
      console.log('Error counting all reservation:', error);
      throw new InternalServerErrorException('Failed count all reservation')
      
    }
  }

  findOne(id: string) {
    return `This action returns a #${id} reservation`;
  }

  async update(id: string, updateReservationDto: CreateReservationDto) {
    try {

      const { dataReservation, DateTime } = updateReservationDto;

      const updatereservation = await this.prisma.reservation.update({
        where: {
          id: id,
        },
        data: {
          dataReservation : dataReservation,
          DateTime : DateTime,
        },
      })
      return updatereservation;
    } catch (error) {
      console.error('Error Updating reservation:', error);
      throw new InternalServerErrorException('Failed to update reservation'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async remove(id: string) {
    try {

      await this.prisma.reservation.delete({
        where: {
          id: id,
        },
      });
    
    } catch (error) {
      console.error('Error deleting reservation:', error);
      throw new InternalServerErrorException('Failed to delete one reservation'); // Gestion d'erreur avec un message personnalisé
    }
  }
  
}
