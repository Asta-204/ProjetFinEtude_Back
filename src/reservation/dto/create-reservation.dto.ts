import { IsDate, IsNotEmpty, IsNumber, IsObject, IsString } from 'class-validator';

export class CreateReservationDto {
  
  @IsObject()
  @IsNotEmpty()
  dataReservation: object;

  @IsDate()
  @IsNotEmpty()
  DateTime: Date;  

  @IsDate()
  @IsNotEmpty()
  Debut: Date; 

  @IsDate()
  @IsNotEmpty()
  Fin: Date;  

  @IsString()
  @IsNotEmpty()
  nbreTotal: string; 
  
  @IsString()
  @IsNotEmpty()
  villeId: string;
}
