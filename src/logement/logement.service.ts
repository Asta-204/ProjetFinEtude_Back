import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateLogementDto } from './dto/create-logement.dto';
import { PrismaService } from 'src/prisma/prisma.service';
// import { UpdateLogementDto } from './dto/update-logement.dto';

@Injectable()
export class LogementService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createLogementDto: CreateLogementDto, userId, files) {
    try {
      const { nom, prix, description, villeId,disponible } = createLogementDto;
      const createLogement = await this.prisma.logement.create({
        data: {
          nom : nom,
          prix : prix,           
          description: description,
          disponible: disponible,
          urlPhotos: "http://localhost:3000/uploads/"+files[0].filename,
          ville: {
            connect: { id: villeId }        // Remplacez `villeId` par l'ID de la ville existante
          },
        }
      })
      return createLogement;
    } catch (error) {
      console.error('Error creating Logement:', error);
      throw new InternalServerErrorException('Failed to create Logement'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async findAll() {
    try {

      return await this.prisma.logement.findMany();
    } catch (error) {
      console.log('Error getting all logement:', error);
      throw new InternalServerErrorException('Failed get all logement')

    }
  }
  

  async findLogementByVille(villeId: string) {
    try {

      return await this.prisma.ville.findUnique({
        where: {
          id: villeId,
        },
        include:{logement: true}
      });

    } catch (error) {
      console.error('Error getting logement by id:', error);
      throw new InternalServerErrorException('Failed to get logement by id'); // Gestion d'erreur avec un message personnalisé
    }
  }

  findOne(id: string) {
    return `This action returns a #${id} logement`;
  }

  // async update(id: string, updateLogementDto: CreateLogementDto) {
  //   try {

  //     const { type, prix, description } = updateLogementDto;

  //     const updateLogement = await this.prisma.logement.update({
  //       where: {
  //         id: id,
  //       },
  //       data: {
  //         type,
  //         prix,           
  //         description: description,
  //       },
  //     })
  //     return updateLogement;
  //   } catch (error) {
  //     console.error('Error Updating logement:', error);
  //     throw new InternalServerErrorException('Failed to update logement'); // Gestion d'erreur avec un message personnalisé
  //   }
  // }

  async remove(id: string) {
    try {

      await this.prisma.logement.delete({
        where: {
          id: id,
        },
      });

    } catch (error) {
      console.error('Error deleting logement:', error);
      throw new InternalServerErrorException('Failed to delete logement'); // Gestion d'erreur avec un message personnalisé
    }
  }


}
