import { ApiProperty } from '@nestjs/swagger';

export class LoginUserDto {
  @ApiProperty({ example: 'stas@mail.ru', description: 'Почтовый адрес' })
  readonly email: string;

  @ApiProperty({ example: '1234', description: 'Пароль пользователя' })
  readonly password: string;
}
