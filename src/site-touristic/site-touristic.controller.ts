import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, UseInterceptors, UploadedFiles, BadRequestException } from '@nestjs/common';
import { SiteTouristicService } from './site-touristic.service';
import { CreateSiteTouristicDto } from './dto/create-site-touristic.dto';
// import { UpdateSiteTouristicDto } from './dto/update-site-touristic.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { FilesInterceptor } from '@nestjs/platform-express';
import { LogicUploadFilesService } from 'src/upload-logic/upload-logic.service';

@Controller('site-touristic')
export class SiteTouristicController {
  constructor(private readonly siteTouristicService: SiteTouristicService) { }

  @UseGuards(JwtAuthGuard)
  @Post('')
  @UseInterceptors(FilesInterceptor('files', 1, new LogicUploadFilesService))
  create(@Request() req, @Body() createSiteTouristicDto: CreateSiteTouristicDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    const userId = req.user.userId
    console.log(files);
    files.map((file) => {
      if (!(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png')) {

        throw new BadRequestException('Le fichier doit être au format PNG ou JPEG');
      }
    })
    return this.siteTouristicService.create(createSiteTouristicDto, userId,files );
  }

  @UseGuards(JwtAuthGuard)
  @Get('all')
  findAll() {
    return this.siteTouristicService.findAll();
  }

  // @UseGuards(JwtAuthGuard)
  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.siteTouristicService.findOne(id);
  // }

  @Get(':villeId')
  findAllByVille(@Param('villeId') villeId: string) { 
    
    return this.siteTouristicService.findSiteTouristicByVille(villeId);
  }

  // @UseGuards(JwtAuthGuard)
  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateSiteTouristicDto: CreateSiteTouristicDto) {
  //   return this.siteTouristicService.update(id, updateSiteTouristicDto);
  // }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.siteTouristicService.remove(id);
  }
}
