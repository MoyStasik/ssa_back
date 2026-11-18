import { Body, Controller, HttpException, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { LoginUserDto } from '../users/dto/login-user.dto.js';

@Controller('/api/auth')
export class AuthController {
  constructor (private authService: AuthService) {}

  @Post('/register')
  async register(@Body() createUserDto: CreateUserDto) {
    return await this.authService.register(createUserDto);
  }

  @Post('/login')
  async login(@Body() loginUserDto: LoginUserDto) {
    const user = await this.authService.validateUser(loginUserDto);
    if (!user) {
      throw new HttpException('Invalid Credentials', 401);
    }

    return user;
  }

  @Post('/me')
  me() {
    return this.authService.me();
  }
}
