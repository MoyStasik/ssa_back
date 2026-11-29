import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { LoginUserDto } from '../users/dto/login-user.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService, private jwtService: JwtService) {}

  async register(createUserDto: CreateUserDto) {
    return await this.usersService.create(createUserDto);
  }

  login(loginUserDto: LoginUserDto) {

  }

  me() {

  }

  async validateUser({ email, password }: LoginUserDto) {
    const user = await this.usersService.getUser(email);
    if (user && user.password === password) {
      const { password: _, ...result } = user.get({ plain: true });
      return this.jwtService.sign(result);
    }

    return null;
  }
}
