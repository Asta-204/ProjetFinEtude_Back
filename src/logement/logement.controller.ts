import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, Request, UploadedFiles, BadRequestException } from '@nestjs/common';
import { LogementService } from './logement.service';
import { CreateLogementDto } from './dto/create-logement.dto';
// import { UpdateLogementDto } from './dto/update-logement.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { FilesInterceptor } from '@nestjs/platform-express';
import { LogicUploadFilesService } from 'src/upload-logic/upload-logic.service';

@Controller('logement')
export class LogementController {
  constructor(private readonly logementService: LogementService) {}

  @UseGuards(JwtAuthGuard)
  @Post('')
  @UseInterceptors(FilesInterceptor('files',1, new LogicUploadFilesService))
  create(@Request() req, @Body() createLogementDto: CreateLogementDto, @UploadedFiles() files : Array<Express.Multer.File>) {
    const userId = req.user.userId;
    console.log(files);

      files.map((file)=>{
          if (!(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png')) {
           
            throw new BadRequestException('Le fichier doit être au format PNG ou JPEG');
          }
        })
    return this.logementService.create(createLogementDto, userId, files);
  }

  @UseGuards(JwtAuthGuard)
  @Get('all')
  findAll() {
    return this.logementService.findAll();
  }

  // @UseGuards(JwtAuthGuard)
  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.logementService.findOne(id);
  // }

  @Get(':villeId')
  findLogementByVille(@Param('villeId') villeId: string) {
    
    return this.logementService.findLogementByVille(villeId);
  }

  // @UseGuards(JwtAuthGuard)
  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateLogementDto: CreateLogementDto) {
  //   return this.logementService.update(id, updateLogementDto);
  // }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.logementService.remove(id);
  }
}
