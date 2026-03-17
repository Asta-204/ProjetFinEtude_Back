import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
// import { UpdateUserDto } from './dto/update-user.dto';
import { UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    
    this.usersService.create(createUserDto);
    return {message: "Inscription réussit"}
  }

  @UseGuards(JwtAuthGuard)
  @Get("all")
  findAll(@Request() req) {
    var role = req.user.role

    if(role === "ADMIN"){

      return this.usersService.findAll();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  findOne(@Request() req) {
    const userId = req.user.userId;
    return this.usersService.findOne(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('update')
  update(@Request() req, @Body() updateUserDto: CreateUserDto) {
    const userId = req.user.userId
    return this.usersService.update(userId, updateUserDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('delete')
  remove(@Request() req) {
    
    const userId = req.user.userId;
   
    return this.usersService.remove(userId);
  } 
  
  @UseGuards(JwtAuthGuard)
  @Delete('delete/:id')
  removeId(@Param('id') id: string, @Request() req) {
    console.log(id +"i");
    
    
    var role = req.user.role;

    if(role === "ADMIN"){
      console.log("adm");
      
      return this.usersService.remove(id);
    }
   
  }
}
