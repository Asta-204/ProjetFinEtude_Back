import {IsNotEmpty,IsString } from 'class-validator';
export class CreateSiteTouristicDto {

  @IsString()
  @IsNotEmpty()
  nom : string;
  
  @IsString()
  @IsNotEmpty()
  type : string;

  @IsString()
  @IsNotEmpty()
  adresse :    string;

  @IsString()
  @IsNotEmpty()
  horaireOuverture : string;

  @IsNotEmpty()
  @IsString()
  prixPersonne : string;

  @IsNotEmpty()
  @IsString()
  villeId  :     string;

}

