import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreatePaiementDto } from './dto/create-paiement.dto';
import { UpdatePaiementDto } from './dto/update-paiement.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PaiementService {
  constructor(private readonly prisma: PrismaService){}

 async create(userId,createPaiementDto: CreatePaiementDto) {
      try{
          const {firstName, lastName,montant,cc_name, cc_number, cc_expiration, cc_cvv} = createPaiementDto;
          
          const createpaiement = await this.prisma.paiement.create({
            data: {
              nom: firstName,
              prenom: lastName,  
              montant: montant,
              nomcarte: cc_name,
              numcarte: cc_number,
              expiration: cc_expiration,
              cvv: cc_cvv,
              user :{
                connect : {id: userId},
              }
            }
          })
          return createpaiement;
        }catch (error) {
          console.error('Error creating paiement:', error);
          throw new InternalServerErrorException('Failed to create paiement'); // Gestion d'erreur avec un message personnalisé
        }
  }

  async findAll() {
    try{

      return await this.prisma.paiement.findMany();
    }catch (error){
      console.log('Error getting all paiement:', error);
      throw new InternalServerErrorException('Failed get all paiement')
      
    }
  } 

  findOne(id: number) {
    return `This action returns a #${id} paiement`;
  }

  update(id: number, updatePaiementDto: UpdatePaiementDto) {
    return `This action updates a #${id} paiement`;
  }

  remove(id: number) {
    return `This action removes a #${id} paiement`;
  }
}
