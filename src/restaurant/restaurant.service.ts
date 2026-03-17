import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
// import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RestaurantService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createRestaurantDto: CreateRestaurantDto, userId, files) {
    try {
      const { nom, adresse, horaireOuverture, menu,prixTable, villeId } = createRestaurantDto;
      const createrestaurant = await this.prisma.restaurant.create({
        data: {
          nom: nom,
          adresse: adresse,
          horaireOuverture: horaireOuverture,
          menu: menu,
          prixTable: prixTable,
          urlPhotos: "http://localhost:3000/uploads/" + files[0].filename,
          ville: {
            connect: { id: villeId },
          },

        }
      })
      return createrestaurant;
    } catch (error) {
      console.error('Error creating restaurant:', error);
      throw new InternalServerErrorException('Failed to create restaurant'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async findAll() {
    try {

      return await this.prisma.restaurant.findMany();
    } catch (error) {
      console.log('Error getting all restaurant:', error);
      throw new InternalServerErrorException('Failed get all restaurant')

    }
  }

  findOne(id: string) {
    return `This action returns a #${id} restaurant`;
  }


  async findRestaurantByVille(villeId: string) {
    try {

      return await this.prisma.ville.findUnique({
        where: {
          id: villeId,
        },
        include: { restaurant: true }
      });

    } catch (error) {
      console.error('Error getting restaurant by id:', error);
      throw new InternalServerErrorException('Failed to get restaurant by id'); // Gestion d'erreur avec un message personnalisé
    }
  }

  // async update(id: string, updateRestaurantDto: CreateRestaurantDto) {
  //   try {

  //     const { nom, adresse, horaireOuverture, menu, photo } = updateRestaurantDto;

  //     const updaterestaurant = await this.prisma.restaurant.update({
  //       where: {
  //         id: id,
  //       },
  //       data: {
  //         nom: nom,
  //         adresse: adresse,
  //         horaireOuverture: horaireOuverture,
  //         menu: menu,
  //         photo: photo,

  //       },
  //     })
  //     return updaterestaurant;
  //   } catch (error) {
  //     console.error('Error Updating restaurant:', error);
  //     throw new InternalServerErrorException('Failed to update restaurant'); // Gestion d'erreur avec un message personnalisé
  //   }
  // }

  async remove(id: string) {
    try {

      await this.prisma.restaurant.delete({
        where: {
          id: id,
        },
      });

    } catch (error) {
      console.error('Error deleting restaurant:', error);
      throw new InternalServerErrorException('Failed to delete restaurant'); // Gestion d'erreur avec un message personnalisé
    }
  }
}
