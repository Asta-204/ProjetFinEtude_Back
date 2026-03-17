import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
// import { UpdateUserDto } from './dto/update-user.dto';
import { InternalServerErrorException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';
import { Role } from '@prisma/client';
import { PrestataireType } from '@prisma/client';
import { User } from './entities/user.entity';
import { log } from 'console';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createUserDto: CreateUserDto) {
    try {
      const { nom, prenom, numero, email, password, paysProvenance, villeUser, prestatairetype,role, commune } = createUserDto;

      console.log(prestatairetype+role);
      
      // Hachage du mot de passe
      const hashedPassword = await bcrypt.hash(password, 10);

      // Création de l'utilisateur
      const user = await this.prisma.user.create({
        data: {
          nom : nom,
          prenom : prenom,
          numero : numero,
          email :email,
          password: hashedPassword,
          paysProvenance : paysProvenance,
          prestatairetype : {
            create: prestatairetype.map((type) => ({ type : type })),
          },
          villeUser : villeUser,
          commune : commune,
          role : role,
          comptes: {
            create: { typeCompte: role }, // Utilisation de l'énumération pour spécifier le type de compte
          },
        },
        include:{prestatairetype: true}
      });



      return user;
    } catch (error) {
      console.error('Error creating user:', error);
      throw new InternalServerErrorException('Failed to create user'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async findAll() {
    try{

      return await this.prisma.user.findMany();
      
    }catch (error) {
      console.error('Error Getting All user:', error);
      throw new InternalServerErrorException('Failed to Get all user'); // Gestion d'erreur avec un message personnalisé
    }
   
  }

  async findOne(userId: string) {

    try {

      const UserData = await this.prisma.user.findUnique({
        where: {
          id: userId,
        },
      });

      // console.log(UserData);
      // Vérifiez si UserData est null avant d'accéder à ses propriétés
      if (!UserData) {
        throw new Error(`User with id ${userId} not found`);
        // Vous pouvez également retourner un objet vide ou un message personnalisé selon vos besoins
      }

      return {
        "nom": UserData.nom,
        "prenom": UserData.prenom,
        "email": UserData.email,
        "numero": UserData.numero,
        "role": UserData.role,
        // "prestatairetype": UserData.pres,
        "paysProvenance": UserData.paysProvenance,
        "villeUser": UserData.villeUser,
        "commune": UserData.commune
      };
    } catch (error) {
      console.error('Error Find user Unique:', error);
      throw new InternalServerErrorException('Failed to Find user'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async update(userId: string, updateUserDto: CreateUserDto) {
    try {

      const { nom, prenom, numero, email, password, paysProvenance, villeUser, commune } = updateUserDto;

      // Hachage du mot de passe
      const hashePassword = await bcrypt.hash(password, 10);

      const updateUser = await this.prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          nom,
          prenom,
          numero,
          email,
          password: hashePassword,
          paysProvenance,
          villeUser,
          commune
        },
      })
      return updateUser;
    } catch (error) {
      console.error('Error Update user:', error);
      throw new InternalServerErrorException('Failed to update user'); // Gestion d'erreur avec un message personnalisé
    }
  }

  async remove(userId: string) {
    try {

      // await this.prisma.compte.deleteMany({
      //   where: {
      //     userId: userId,
      //   }
      // })
      console.log(userId+"id");
      

      await this.prisma.user.delete({
        where: {
          id: userId,
        },
      });
    
    } catch (error) {
      console.error('Error deleting user:', error);
      throw new InternalServerErrorException('Failed to delete user'); // Gestion d'erreur avec un message personnalisé
    }
  }
}
