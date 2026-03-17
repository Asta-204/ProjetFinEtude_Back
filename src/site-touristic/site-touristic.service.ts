import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateSiteTouristicDto } from './dto/create-site-touristic.dto';
// import { UpdateSiteTouristicDto } from './dto/update-site-touristic.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SiteTouristicService {
  constructor(private readonly prisma : PrismaService){}

  async create(createSiteTouristicDto, userId, files) {
    try{
      const {nom, adresse, horaireOuverture, villeId,prixPersonne, type} = createSiteTouristicDto;
      const createsiteTouristic = await this.prisma.siteTouristic.create({
        data: {
          nom : nom,
          type : type,
          adresse : adresse,
          horaireOuverture :  horaireOuverture,
          prixPersonne :  prixPersonne,
          urlPhotos: "http://localhost:3000/uploads/"+files[0].filename,
          ville:{
            connect:{id: villeId}
          },
        },
      })
      return createsiteTouristic;
    }catch (error) {
      console.error('Error creating siteTouristic:', error);
      throw new InternalServerErrorException('Failed to create siteTouristic'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async findAll() {
    try{

      return await this.prisma.siteTouristic.findMany();
    }catch (error){
      console.log('Error getting all SiteTouristic:', error);
      throw new InternalServerErrorException('Failed get all SiteTouristic')
      
    }
  }

  findOne(id: string) {
    return `This action returns a #${id} siteTouristic`;
  }

  
  
  async findSiteTouristicByVille(villeId: string) {
    try {

      return await this.prisma.ville.findUnique({
        where: {
          id: villeId,
        },
        include:{sitetouristic: true}
      });

    } catch (error) {
      console.error('Error getting site touristique by id:', error);
      throw new InternalServerErrorException('Failed to get site touristique by id'); // Gestion d'erreur avec un message personnalisé
    }
  }


  // async update(id: string, updateSiteTouristicDto: CreateSiteTouristicDto) {
  //   try {

  //     const { nom, description } = updateSiteTouristicDto;

  //     const updateSiteTouristic = await this.prisma.siteTouristic.update({
  //       where: {
  //         id: id,
  //       },
  //       data: {
  //         nom: nom,
  //         description: description,
  //       },
  //     })
  //     return updateSiteTouristic;
  //   } catch (error) {
  //     console.error('Error Updating siteTouristic:', error);
  //     throw new InternalServerErrorException('Failed to update siteTouristic'); // Gestion d'erreur avec un message personnalisé
  //   }
  // }

  async remove(id: string) {
    try {

      await this.prisma.siteTouristic.delete({
        where: {
          id: id,
        },
      });
    
    } catch (error) {
      console.error('Error deleting siteTouristic:', error);
      throw new InternalServerErrorException('Failed to delete siteTouristic'); // Gestion d'erreur avec un message personnalisé
    }
  
  }
}
