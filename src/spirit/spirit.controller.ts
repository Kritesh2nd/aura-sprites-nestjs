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
import { SpiritService } from './spirit.service';
import { CreateSpiritDto, UpdateSpiritDto } from './dto/spirit.dto';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Spirits')
@UseGuards(JwtAuthGuard)
@Controller('spirits')
export class SpiritController {
  constructor(private readonly spiritService: SpiritService) {}

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a spirit (requires token)' })
  @ApiResponse({ status: 201, description: 'Spirit created.' })
  @ApiResponse({ status: 409, description: 'Slug already exists.' })
  create(@Body() dto: CreateSpiritDto) {
    return this.spiritService.create(dto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all spirits (public)' })
  @ApiResponse({ status: 200, description: 'List of spirits.' })
  findAll() {
    return this.spiritService.findAll();
  }

  @Public()
  @Get(':id')
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Get spirit by ID (public)' })
  @ApiResponse({ status: 200, description: 'Spirit found.' })
  @ApiResponse({ status: 404, description: 'Spirit not found.' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.spiritService.findOne(id);
  }

  @Public()
  @Get('slug/:slug')
  @ApiParam({ name: 'slug', type: String, example: 'vodka' })
  @ApiOperation({ summary: 'Get spirit by slug (public)' })
  @ApiResponse({ status: 200, description: 'Spirit found.' })
  @ApiResponse({ status: 404, description: 'Spirit not found.' })
  findBySlug(@Param('slug') slug: string) {
    return this.spiritService.findBySlug(slug);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Update spirit by ID (requires token)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateSpiritDto) {
    return this.spiritService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Delete spirit by ID (requires token)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.spiritService.remove(id);
  }
}
