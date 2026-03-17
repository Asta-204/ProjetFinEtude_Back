import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateVilleDto } from './dto/create-ville.dto';
import { PrismaService } from 'src/prisma/prisma.service';
// import { UpdateVilleDto } from './dto/update-ville.dto';

@Injectable()
export class VillesService {
  constructor(private readonly prisma : PrismaService){}

  async create(createVilleDto: CreateVilleDto, userId, files) {
    try{
      console.log(files +"j");
      
      const {nom, description} = createVilleDto;
      const createVille = await this.prisma.ville.create({
        data: {
          nom : nom,
          description : description,
          urlPhotos: "http://localhost:3000/uploads/"+files[0].filename,
          user: {
            connect:{id: userId}  
          },
          // photos:{
          //   create : files.map((file)=>{
          //     console.log(file.path);
              
          //     url: file.path
          //     console.log(file.path+"ur");  
              
          //   })
          // },
        },
        // include: {
        //   photos: true,  // Inclut les photos dans la réponse
        // },
      })
      return createVille;
    }catch (error) {
      console.error('Error creating ville:', error);
      throw new InternalServerErrorException('Failed to create ville'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async findAll() {
    try{

      return await this.prisma.ville.findMany();
    }catch (error){
      console.log('Error getting all ville:', error);
      throw new InternalServerErrorException('Failed get all ville')
      
    }
  }

  async findOne(id: string) {
    try {
      return await this.prisma.ville.findUnique({
        where : {
          id : id
        }
      })
    } catch (error) {
      console.error('Error deleting ville:', error);
      throw new InternalServerErrorException('Failed to get ville by id');
    }
    //  `This action returns a #${id} ville`;
  }

  // async update(id: string, updateVilleDto: CreateVilleDto) {
  //   try {

  //     const { nom, description } = updateVilleDto;

  //     const updateVille = await this.prisma.ville.update({
  //       where: {
  //         id: id,
  //       },
  //       data: {
  //         nom: nom,
  //         description: description,
  //       },
  //     })
  //     return updateVille;
  //   } catch (error) {
  //     console.error('Error Updating ville:', error);
  //     throw new InternalServerErrorException('Failed to update ville'); // Gestion d'erreur avec un message personnalisé
  //   }
  // }
  
  async remove(id: string) {
    try {

      await this.prisma.ville.delete({
        where: {
          id: id,
        },
      });
    
    } catch (error) {
      console.error('Error deleting ville:', error);
      throw new InternalServerErrorException('Failed to delete ville'); // Gestion d'erreur avec un message personnalisé
    }
  }
}
