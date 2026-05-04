import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@auraspirits.com' })
  @IsEmail({}, { message: 'Please provide a valid email address.' })
  email!: string;

  @ApiProperty({ example: 'Admin@AuraSpirits2024' })
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters.' })
  password!: string;
}

export class LoginResponseDto {
  @ApiProperty()
  accessToken!: string;

  @ApiProperty()
  user!: {
    name: string;
    title: string;
    email: string;
    phone: string;
    avatar: string | null;
    initials: string;
    role: string;
    lastLogin: string;
    timezone: string;
  };
}
