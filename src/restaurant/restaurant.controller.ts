import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, UseInterceptors, UploadedFiles, BadRequestException } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
// import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { FilesInterceptor } from '@nestjs/platform-express';
import { LogicUploadFilesService } from 'src/upload-logic/upload-logic.service';

@Controller('restaurant')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) { }

  @UseGuards(JwtAuthGuard)
  @Post('')
  @UseInterceptors(FilesInterceptor('files', 1, new LogicUploadFilesService))
  create(@Request() req, @Body() createRestaurantDto: CreateRestaurantDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    const userId = req.user.userId;

    files.map((file) => {
      if (!(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png')) {

        throw new BadRequestException('Le fichier doit être au format PNG ou JPEG');
      }
    })
    return this.restaurantService.create(createRestaurantDto, userId, files);
  }

  @UseGuards(JwtAuthGuard)
  @Get('all')
  findAll() {
    return this.restaurantService.findAll();
  }

  // @UseGuards(JwtAuthGuard)
  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.restaurantService.findOne(id);
  // }

  @Get(':villeId')
  findRestaurantByVille(@Param('villeId') villeId: string) {
    
    return this.restaurantService.findRestaurantByVille(villeId);
  }

  // @UseGuards(JwtAuthGuard)
  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateRestaurantDto: CreateRestaurantDto) {
  //   return this.restaurantService.update(id, updateRestaurantDto);
  // }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.restaurantService.remove(id);
  }
}
