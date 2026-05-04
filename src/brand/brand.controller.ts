import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { BrandService } from './brand.service';
import { CreateBrandDto, UpdateBrandDto } from './dto/brand.dto';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Brand')
@UseGuards(JwtAuthGuard)
@Controller('brand')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create brand (requires token)' })
  @ApiResponse({ status: 201, description: 'Brand created.' })
  @ApiResponse({ status: 409, description: 'Brand already exists.' })
  create(@Body() dto: CreateBrandDto) {
    return this.brandService.create(dto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all brands (public)' })
  @ApiResponse({ status: 200, description: 'List of brands.' })
  findAll() {
    return this.brandService.findAll();
  }

  @Public()
  @Get(':id')
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Get brand by ID (public)' })
  @ApiResponse({ status: 200, description: 'Brand found.' })
  @ApiResponse({ status: 404, description: 'Brand not found.' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.brandService.findOne(id);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Update brand by ID (requires token)' })
  @ApiResponse({ status: 200, description: 'Brand updated.' })
  @ApiResponse({ status: 404, description: 'Brand not found.' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateBrandDto) {
    return this.brandService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Delete brand by ID (requires token)' })
  @ApiResponse({ status: 200, description: 'Brand deleted.' })
  @ApiResponse({ status: 404, description: 'Brand not found.' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.brandService.remove(id);
  }
}
