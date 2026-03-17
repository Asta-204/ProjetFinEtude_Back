import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { VillesModule } from './villes/villes.module';
import { LogementModule } from './logement/logement.module';
import { VehiculeModule } from './vehicule/vehicule.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { SiteTouristicModule } from './site-touristic/site-touristic.module';
import { ReservationModule } from './reservation/reservation.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { PaiementModule } from './paiement/paiement.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [ 
    ServeStaticModule.forRoot({
    rootPath: join(__dirname, '..', 'uploads'), // Répertoire des fichiers
    serveRoot: '/uploads', // URL de base pour accéder aux fichiers
  }),
    UsersModule, PrismaModule, AuthModule, VillesModule, LogementModule, VehiculeModule, RestaurantModule, SiteTouristicModule, ReservationModule, PaiementModule, EmailModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
