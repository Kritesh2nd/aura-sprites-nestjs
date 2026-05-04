import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsArray,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateDirectorDto {
  @ApiProperty({ example: 'Sir Alistair Montgomery' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name: string;

  @ApiProperty({ example: 'Chairman & Founder' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @ApiProperty({ example: '1987' })
  @IsString()
  @IsNotEmpty()
  @MinLength(4)
  @MaxLength(10)
  since: string;

  @ApiPropertyOptional({ example: 'https://cdn.example.com/photo.jpg', nullable: true })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  image?: string | null;

  @ApiProperty({ example: 'AM', description: 'Up to 3 characters' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(5)
  initials: string;

  @ApiProperty({ example: 'A visionary distiller with over 40 years...' })
  @IsString()
  @IsNotEmpty()
  bio: string;

  @ApiProperty({ example: 'Every bottle we release must be something I\'m proud to serve.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  quote: string;

  @ApiProperty({ example: ['Master Distillation', 'Brand Strategy'] })
  @IsArray()
  @IsString({ each: true })
  expertise: string[];

  @ApiPropertyOptional({ example: 'https://linkedin.com/in/alistair' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  linkedin?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  visible?: boolean;
}

export class UpdateDirectorDto extends PartialType(CreateDirectorDto) {}
