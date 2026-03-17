import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
// import { UpdateAuthDto } from './dto/update-auth.dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwtService: JwtService) { }
  async create(createAuthDto: CreateAuthDto) {
    const { email, password } = createAuthDto;
    const existUser = await this.prisma.user.findUnique({
      where: {
        email,
      }
    });

    const isPasswordVerif = await bcrypt.compare(password, existUser.password)
    if (!isPasswordVerif) {
      throw new Error("Le mot de passe n'est pas correcte")
    }


    if (!existUser) {
      throw new Error("L'utilisateur n'existe pas")
    }

    // Le payload est constitué du nom ou email et du password de l'user
    const payload = { sub: existUser.id, role: existUser.role };
    console.log("id", payload);
    if (existUser) {

      return {
        msg: "Authentification réussie",
        access_token: await this.jwtService.signAsync(payload),
      };
    }
  }

}
