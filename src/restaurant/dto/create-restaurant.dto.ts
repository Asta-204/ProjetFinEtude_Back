import {IsEmail, IsNotEmpty, IsString } from 'class-validator';
export class CreateRestaurantDto {

  @IsString()
  @IsNotEmpty()
  nom : string;

  @IsString()
  @IsNotEmpty()
  adresse :  string;

  @IsString()
  @IsNotEmpty()
  horaireOuverture: string;

  @IsString()
  @IsNotEmpty()
  menu :  string;  
  
  @IsString()
  @IsNotEmpty()
  prixTable :  string; 
  
  @IsString()
  @IsNotEmpty()
  villeId :  string;


}

