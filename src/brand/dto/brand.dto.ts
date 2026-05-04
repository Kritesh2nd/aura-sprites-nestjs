import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateBrandDto {
  @ApiProperty({ example: 'AURA' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiProperty({ example: 'Crafted Beyond Ordinary' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  tagline: string;

  @ApiProperty({ example: "Premium spirits distilled from the world's finest ingredients" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  subTagline: string;

  @ApiProperty({ example: '1987' })
  @IsString()
  @IsNotEmpty()
  @MinLength(4)
  @MaxLength(10)
  founded: string;

  @ApiProperty({ example: 'Scotland & Asia' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  origin: string;

  @ApiProperty({ example: 'AURA Spirits has spent decades...' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'hello@auraspirits.com' })
  @IsEmail({}, { message: 'Please provide a valid email.' })
  email: string;

  @ApiProperty({ example: '+1 (800) 287-2648' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  phone: string;

  @ApiProperty({ example: '12 Distillery Row, Edinburgh, Scotland EH1 2AB' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  address: string;

  @ApiPropertyOptional({ example: '@auraspirits' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  instagram?: string;

  @ApiPropertyOptional({ example: 'AURA Spirits' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  facebook?: string;
}

export class UpdateBrandDto extends PartialType(CreateBrandDto) {}
