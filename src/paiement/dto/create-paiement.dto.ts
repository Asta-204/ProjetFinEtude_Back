import { IsEmpty, IsString } from "class-validator";
export class CreatePaiementDto {

    @IsEmpty()
    @IsString()
    firstName: string;

    @IsEmpty()
    @IsString()
    lastName: string;

    @IsEmpty()
    @IsString()
    montant: string;

    @IsEmpty()
    @IsString()
    cc_name: string;

    @IsEmpty()
    @IsString()
    cc_number: string;

    @IsEmpty()
    @IsString()
    cc_expiration: string;

    @IsEmpty()
    @IsString()
    cc_cvv: string;
    
}
