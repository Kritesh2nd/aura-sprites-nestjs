import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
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
import { DirectorService } from './director.service';
import { CreateDirectorDto, UpdateDirectorDto } from './dto/director.dto';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Directors')
@UseGuards(JwtAuthGuard)
@Controller('directors')
export class DirectorController {
  constructor(private readonly directorService: DirectorService) {}

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create director (requires token)' })
  @ApiResponse({ status: 201, description: 'Director created.' })
  create(@Body() dto: CreateDirectorDto) {
    return this.directorService.create(dto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get all directors (public)' })
  @ApiResponse({ status: 200, description: 'List of directors.' })
  findAll() {
    return this.directorService.findAll();
  }

  @Public()
  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiOperation({ summary: 'Get director by ID (public)' })
  @ApiResponse({ status: 200, description: 'Director found.' })
  @ApiResponse({ status: 404, description: 'Director not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.directorService.findOne(id);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiParam({ name: 'id', type: Number })
  @ApiOperation({ summary: 'Update director by ID (requires token)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDirectorDto,
  ) {
    return this.directorService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number })
  @ApiOperation({ summary: 'Delete director by ID (requires token)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.directorService.remove(id);
  }
}
