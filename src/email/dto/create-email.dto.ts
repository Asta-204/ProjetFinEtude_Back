import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateEmailDto {

    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsNotEmpty()
    @IsString()
    textarea: string
}
