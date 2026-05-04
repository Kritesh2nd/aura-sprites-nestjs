import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  IsBoolean,
  MaxLength,
  IsInt,
  Min,
  Max,
  IsIn,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateContactDto {
  @ApiProperty({ example: 'James Whitfield' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  fullName: string;

  @ApiProperty({ example: 'james.whitfield@luxurytravel.com' })
  @IsEmail({}, { message: 'Please provide a valid email address.' })
  email: string;

  @ApiProperty({ example: 'Wholesale Partnership Inquiry' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  subject: string;

  @ApiProperty({
    example: 'We are a luxury travel company and would like to discuss...',
  })
  @IsString()
  @IsNotEmpty()
  message: string;
}

export class UpdateContactDto {
  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  read?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  starred?: boolean;
}

export class ContactPaginationQueryDto {
  @ApiPropertyOptional({
    example: 1,
    default: 1,
    description: 'Page number (1-based)',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    example: 10,
    default: 10,
    description: 'Items per page (max 100)',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 10;

  @ApiPropertyOptional({
    example: 'unread',
    enum: ['all', 'read', 'unread', 'starred'],
    default: 'all',
  })
  @IsOptional()
  @IsIn(['all', 'read', 'unread', 'starred'])
  filter?: 'all' | 'read' | 'unread' | 'starred' = 'all';

  @ApiPropertyOptional({
    example: 'partnership',
    description: 'Search in fullName, email, subject',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @ApiPropertyOptional({
    example: 'date',
    enum: ['date', 'createdAt'],
    default: 'date',
  })
  @IsOptional()
  @IsIn(['date', 'createdAt'])
  sortBy?: 'date' | 'createdAt' = 'date';

  @ApiPropertyOptional({
    example: 'DESC',
    enum: ['ASC', 'DESC'],
    default: 'DESC',
  })
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  order?: 'ASC' | 'DESC' = 'DESC';
}

export class PaginatedContactResponseDto {
  @ApiProperty({ isArray: true })
  data: unknown[];

  @ApiProperty()
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}
