import {IsNotEmpty } from 'class-validator';

export class CreateVilleDto {
  @IsNotEmpty()
  nom : string;

  @IsNotEmpty()
  description :  string;

}
