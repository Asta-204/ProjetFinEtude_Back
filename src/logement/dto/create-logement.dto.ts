import {IsNotEmpty, IsString } from 'class-validator';
export class CreateLogementDto {

  @IsNotEmpty()
  nom : string;

  @IsString()
  @IsNotEmpty()
  prix : string; 

  @IsString()
  @IsNotEmpty()
  description :  string; 
  

  @IsNotEmpty()
  @IsString()
  villeId :  string; 
  
  @IsString()
  @IsNotEmpty()
  disponible :  string;

}

