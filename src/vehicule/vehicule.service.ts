import { Injectable } from '@nestjs/common';
import { CreateVehiculeDto } from './dto/create-vehicule.dto';
// import { UpdateVehiculeDto } from './dto/update-vehicule.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { InternalServerErrorException } from '@nestjs/common';
import { connect } from 'http2';

@Injectable()
export class VehiculeService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createVehiculeDto : CreateVehiculeDto, userId, files) {
    try {
      const { disponible, modele, marque, prix, villeId } = createVehiculeDto;
      const createVehicule = await this.prisma.vehicule.create({
        data: {
          disponible: disponible,
          modele: modele,
          marque: marque,
          prix: prix,
          urlPhotos: "http://localhost:3000/uploads/"+files[0].filename,
          ville: {
            connect: { id: villeId }
          }

        }
      })

      // Ajoute chaque photo en liant à l'utilisateur créé
      // const photos = await this.prisma.photos.create({
      //   data:{
      //     url : photoUrls,
      //     userId:{
      //       connect: {userId}
      //     }
      //   }
      // })

      return {createVehicule};
    } catch (error) {
      console.error('Error creating vehicule:', error);
      throw new InternalServerErrorException('Failed to create vehicule'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async findAll() {
    try {

      return await this.prisma.vehicule.findMany();
    } catch (error) {
      console.log('Error getting all vehicule:', error);
      throw new InternalServerErrorException('Failed get all vehicule')

    }
  }

  findOne(id: string) {
    return `This action returns a #${id} vehicule`;
  }
  
  async findVehiculeByVille(villeId: string) {
    try {

      return await this.prisma.ville.findUnique({
        where: {
          id: villeId,
        },
        include:{vehicule: true}
      });

    } catch (error) {
      console.error('Error getting vehicule by id:', error);
      throw new InternalServerErrorException('Failed to get vehicule by id'); // Gestion d'erreur avec un message personnalisé
    }
  }

  // async update(id: string, updateVehiculeDto: CreateVehiculeDto) {
  //   try {

  //     const { nom, description } = updateVehiculeDto;

  //     const updateVehicule = await this.prisma.vehicule.update({
  //       where: {
  //         id: id,
  //       },
  //       data: {
  //         nom: nom,
  //         description: description,
  //       },
  //     })
  //     return updateVehicule;
  //   } catch (error) {
  //     console.error('Error Updating vehicule:', error);
  //     throw new InternalServerErrorException('Failed to update vehicule'); // Gestion d'erreur avec un message personnalisé
  //   }
  // }

  async remove(id: string) {
    try {

      await this.prisma.vehicule.delete({
        where: {
          id: id,
        },
      });

    } catch (error) {
      console.error('Error deleting vehicule:', error);
      throw new InternalServerErrorException('Failed to delete vehicule'); // Gestion d'erreur avec un message personnalisé
    }
  }
}
