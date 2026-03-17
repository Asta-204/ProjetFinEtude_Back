import {IsNotEmpty, IsString, IsArray } from 'class-validator';
// import { Type } from 'class-transformer';
export class CreateVehiculeDto {

  @IsString()
  @IsNotEmpty()
  villeId  :     string;
  
  @IsString()
  @IsNotEmpty()
  disponible  :          string;
  
  @IsString()
  @IsNotEmpty()
  prix  :          string;

  @IsString()
  @IsNotEmpty()
  marque    :       string;

  @IsString()
  @IsNotEmpty()
  modele    :       string;

  // @IsString()
  // @IsNotEmpty()
  // immatriculation : string;

}

