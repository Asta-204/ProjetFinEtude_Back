import { PrestataireType } from '@prisma/client';
import { Role } from '@prisma/client';
import { IsEmail, IsNotEmpty,MinLength, IsEnum, IsArray, IsString } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  nom : string;

  @IsNotEmpty()
  prenom :  string;

  @IsNotEmpty()
  numero :  string;

  @IsNotEmpty()
  @MinLength(6)
  password : string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  paysProvenance :  string;

  @IsNotEmpty()
  @IsEnum(Role)
  role : Role
  
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true }) 
  prestatairetype: string[]; // Accepter plusieurs catégories
  
  @IsNotEmpty()
  villeUser : string;

  @IsNotEmpty()
  commune : string;

}

// {
  
//   "nom" : "AKAGBOR",

  
//   "prenom" :  "KOFFI KEKELI CEDRIC",

  
//   "numero" :  "0556273199",

  
  
//   "password" : "kekeli24",

  
  
//   "email": "kekeli.akagbor@gmail.com",

  
//   "paysProvenance" :  "Mali",
  
  
//   "typeacteur" : "TypeActeur",
  
  
//   "villeUser" : "Abidjan",
  
//   "commune" : "Marcory",

// }