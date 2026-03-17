import { Controller, Get, Request, Post, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { UsersService } from './users/users.service';


@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  //localhost:3000
  @Get()
  getHello(): string {
    return this.appService.getHello();
  } 

  @UseGuards(JwtAuthGuard)
        @Get('profile')
        async getProfile(@Request() req:UsersService) {

          //  const userProfile = await this.userService.getUser(id)
          //  return req.getUser;
        }
 
}
