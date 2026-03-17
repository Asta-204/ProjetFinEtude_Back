import { IsNotEmpty, IsEmail, MinLength } from "class-validator";

export class CreateAuthDto {
  @IsNotEmpty()
  @MinLength(6)
  password : string;

  @IsEmail()
  @IsNotEmpty()
  email: string;
}
