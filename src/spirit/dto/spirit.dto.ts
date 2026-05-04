import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsArray,
  IsHexColor,
  ValidateNested,
  MaxLength,
  Min,
  Max,
  Matches,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class FlavorProfileDto {
  @ApiProperty({ example: 'Delicate grain sweetness with a whisper of citrus zest' })
  @IsString()
  @IsNotEmpty()
  nose: string;

  @ApiProperty({ example: 'Exceptionally smooth entry, creamy mid-palate' })
  @IsString()
  @IsNotEmpty()
  palate: string;

  @ApiProperty({ example: 'Long, silky finish with a gentle warmth' })
  @IsString()
  @IsNotEmpty()
  finish: string;
}

export class CreateSpiritDto {
  @ApiProperty({ example: 'AURA Vodka' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name: string;

  @ApiProperty({ example: 'Vodka' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  shortName: string;

  @ApiProperty({ example: 'vodka', description: 'URL-friendly slug, must be unique' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @Matches(/^[a-z0-9-]+$/, {
    message: 'Slug must be lowercase letters, numbers and hyphens only.',
  })
  slug: string;

  @ApiProperty({ example: 'Purity Redefined' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  tagline: string;

  @ApiProperty({ example: 'Born in the frost-swept plains...' })
  @IsString()
  @IsNotEmpty()
  story: string;

  @ApiProperty({ example: 'Finland' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  origin: string;

  @ApiProperty({ example: 40, description: 'Alcohol by volume percentage' })
  @IsNumber()
  @Min(0)
  @Max(100)
  abv: number;

  @ApiPropertyOptional({ example: '#E8F4FD' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  color?: string;

  @ApiPropertyOptional({ example: '#0EA5E9' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  accentColor?: string;

  @ApiPropertyOptional({ example: 'from-sky-400 via-blue-500 to-indigo-600' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  bottleGradient?: string;

  @ApiPropertyOptional({ example: 'rgba(14, 165, 233, 0.4)' })
  @IsString()
  @IsOptional()
  @MaxLength(60)
  glowColor?: string;

  @ApiProperty({ example: ['Crisp', 'Clean', 'Silky'] })
  @IsArray()
  @IsString({ each: true })
  tastingNotes: string[];

  @ApiProperty({ type: FlavorProfileDto })
  @ValidateNested()
  @Type(() => FlavorProfileDto)
  flavorProfile: FlavorProfileDto;

  @ApiProperty({ example: 'Six-time distillation...' })
  @IsString()
  @IsNotEmpty()
  whatMakesItDifferent: string;

  @ApiProperty({ example: ['World Spirits Award Gold 2023'] })
  @IsArray()
  @IsString({ each: true })
  awards: string[];

  @ApiPropertyOptional({ example: 'Best served ice-cold, neat' })
  @IsString()
  @IsOptional()
  servingSuggestion?: string;

  @ApiProperty({ example: ['Caviar', 'Oysters'] })
  @IsArray()
  @IsString({ each: true })
  pairsWith: string[];

  @ApiPropertyOptional({ example: '🧊' })
  @IsString()
  @IsOptional()
  @MaxLength(10)
  visualEmoji?: string;

  @ApiPropertyOptional({ example: 'Ultra Premium' })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  badge?: string;

  @ApiPropertyOptional({ example: true, default: true })
  @IsBoolean()
  @IsOptional()
  visible?: boolean;
}

export class UpdateSpiritDto extends PartialType(CreateSpiritDto) {}
