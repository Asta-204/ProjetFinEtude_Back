import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, UploadedFiles, UseInterceptors, BadRequestException } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';
import { CreateVehiculeDto } from './dto/create-vehicule.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Express } from 'express';
import { Multer } from 'multer';
import { LogicUploadFilesService } from 'src/upload-logic/upload-logic.service';

// import { UseGuards } from '@nestjs/common';
// import { UpdateVehiculeDto } from './dto/update-vehicule.dto';

@Controller('vehicule')
export class VehiculeController {
  constructor(private readonly vehiculeService: VehiculeService) {}

  @UseGuards(JwtAuthGuard)
  @Post('')
  @UseInterceptors(FilesInterceptor('files',1, new LogicUploadFilesService)) // Limite de 10 fichiers par requête
  create(@Request() req, @Body() createVehiculeDto: CreateVehiculeDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    const userId = req.user.userId

    console.log(req.user.role);
    
    console.log(files);

    files.map((file)=>{
      if (!(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png')) {
       
        throw new BadRequestException('Le fichier doit être au format PNG ou JPEG');
      }
    })
     
    // const photoUrls = files.map((file) => file.path); // Récupère le chemin de chaque fichier
    return this.vehiculeService.create(createVehiculeDto,userId,files);

  }

  @UseGuards(JwtAuthGuard)
  @Get('all')
  findAll() {
    
    return this.vehiculeService.findAll();
  }

  // @UseGuards(JwtAuthGuard)
  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.vehiculeService.findOne(id);
  // } 
  
  @Get(':villeId')
  findVehiculeByVille(@Param('villeId') villeId: string) {
    
    return this.vehiculeService.findVehiculeByVille(villeId);
  }

  // @UseGuards(JwtAuthGuard)
  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateVehiculeDto: CreateVehiculeDto) {
  //   return this.vehiculeService.update(id, updateVehiculeDto);
  // } 

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.vehiculeService.remove(id);
  }
}
