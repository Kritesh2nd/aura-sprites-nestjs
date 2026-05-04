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
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ContactService } from './contact.service';
import {
  CreateContactDto,
  UpdateContactDto,
  ContactPaginationQueryDto,
  PaginatedContactResponseDto,
} from './dto/contact.dto';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Contacts')
@UseGuards(JwtAuthGuard)
@Controller('contacts')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  // Public — anyone can submit a contact form
  @Public()
  @Post()
  @ApiOperation({
    summary: 'Submit a contact message (public — from website form)',
  })
  @ApiResponse({ status: 201, description: 'Message received.' })
  create(@Body() dto: CreateContactDto) {
    return this.contactService.create(dto);
  }

  // Admin — requires token
  @Get()
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get all contact messages, no pagination (requires token)',
  })
  @ApiResponse({ status: 200, description: 'All messages.' })
  findAll() {
    return this.contactService.findAll();
  }

  @Get('paginated')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get paginated contact messages (requires token)',
    description:
      'Supports filter (all|read|unread|starred), search, sort and pagination.',
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated result.',
    type: PaginatedContactResponseDto,
  })
  findPaginated(@Query() query: ContactPaginationQueryDto) {
    return this.contactService.findPaginated(query);
  }

  @Get('stats')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get message statistics (requires token)' })
  @ApiResponse({ status: 200, description: 'Stats object.' })
  getStats() {
    return this.contactService.getStats();
  }

  @Get(':id')
  @ApiBearerAuth()
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Get contact message by ID (requires token)' })
  @ApiResponse({ status: 200, description: 'Message found.' })
  @ApiResponse({ status: 404, description: 'Message not found.' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.contactService.findOne(id);
  }

  @Patch('mark-all-read')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mark all messages as read (requires token)' })
  markAllRead() {
    return this.contactService.markAllRead();
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Update read/starred status (requires token)' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateContactDto,
  ) {
    return this.contactService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOperation({ summary: 'Delete contact message by ID (requires token)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.contactService.remove(id);
  }
}
