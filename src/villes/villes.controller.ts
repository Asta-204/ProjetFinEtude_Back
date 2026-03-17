import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards,UseInterceptors, Request, UploadedFiles, BadRequestException } from '@nestjs/common';
import { VillesService } from './villes.service';
import { CreateVilleDto } from './dto/create-ville.dto';
// import { UpdateVilleDto } from './dto/update-ville.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { FilesInterceptor } from '@nestjs/platform-express';
import { LogicUploadFilesService } from 'src/upload-logic/upload-logic.service';

@Controller('villes')
export class VillesController {
  constructor(private readonly villesService: VillesService) {}

  @UseGuards(JwtAuthGuard)
  @Post('add')
  @UseInterceptors(FilesInterceptor('files',1, new LogicUploadFilesService ))
  create(@Request() req, @Body() createVilleDto: CreateVilleDto, @UploadedFiles() files : Array<Express.Multer.File>) {
    const userId = req.user.userId
    console.log(req.user.role);
    
    console.log(files);

    files.map((file)=>{
      if (!(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png')) {
       
        throw new BadRequestException('Le fichier doit être au format PNG ou JPEG');
      }
    })
    
    return  this.villesService.create(createVilleDto, userId, files);
  }

  


  
  @Get('all')
  findAll() {
    return this.villesService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    console.log(id);
    
    
    return this.villesService.findOne(id);
  }

  // @UseGuards(JwtAuthGuard)
  // @Patch(':id')
  // update(@Request() req, @Body() updateVilleDto: CreateVilleDto) {
  //   const userId = req.user.userId
  //   return this.villesService.update(userId, updateVilleDto);
  // }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.villesService.remove(id);
  }
}
