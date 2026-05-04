import {
  Injectable,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { ContactEntity } from './contact.entity';
import {
  CreateContactDto,
  UpdateContactDto,
  ContactPaginationQueryDto,
  PaginatedContactResponseDto,
} from './dto/contact.dto';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(
    @InjectRepository(ContactEntity)
    private readonly contactRepo: Repository<ContactEntity>,
  ) {}

  async create(dto: CreateContactDto): Promise<ContactEntity> {
    const contact = this.contactRepo.create({
      ...dto,
      date: new Date(),
    });
    const saved = await this.contactRepo.save(contact);
    this.logger.log(`Contact message received from: ${saved.email} — id: ${saved.id}`);
    return saved;
  }

  async findAll(): Promise<ContactEntity[]> {
    return this.contactRepo.find({ order: { date: 'DESC' } });
  }

  async findPaginated(
    query: ContactPaginationQueryDto,
  ): Promise<PaginatedContactResponseDto> {
    const {
      page = 1,
      limit = 10,
      filter = 'all',
      search,
      sortBy = 'date',
      order = 'DESC',
    } = query;

    const skip = (page - 1) * limit;

    const qb = this.contactRepo.createQueryBuilder('contact');

    // Filter
    if (filter === 'read') {
      qb.andWhere('contact.read = :read', { read: true });
    } else if (filter === 'unread') {
      qb.andWhere('contact.read = :read', { read: false });
    } else if (filter === 'starred') {
      qb.andWhere('contact.starred = :starred', { starred: true });
    }

    // Search across fullName, email, subject
    if (search) {
      const searchLower = `%${search.toLowerCase()}%`;
      qb.andWhere(
        '(LOWER(contact.full_name) LIKE :s OR LOWER(contact.email) LIKE :s OR LOWER(contact.subject) LIKE :s)',
        { s: searchLower },
      );
    }

    // Sort
    const sortColumn =
      sortBy === 'createdAt' ? 'contact.createdAt' : 'contact.date';
    qb.orderBy(sortColumn, order as 'ASC' | 'DESC');

    // Pagination
    qb.skip(skip).take(limit);

    const [data, total] = await qb.getManyAndCount();
    const totalPages = Math.ceil(total / limit);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async findOne(id: string): Promise<ContactEntity> {
    const contact = await this.contactRepo.findOne({ where: { id } });
    if (!contact) {
      throw new NotFoundException(`Contact message with id "${id}" not found.`);
    }
    return contact;
  }

  async update(id: string, dto: UpdateContactDto): Promise<ContactEntity> {
    const contact = await this.findOne(id);
    Object.assign(contact, dto);
    const updated = await this.contactRepo.save(contact);
    this.logger.log(`Contact updated: ${id}`);
    return updated;
  }

  async markAllRead(): Promise<{ message: string; count: number }> {
    const result = await this.contactRepo
      .createQueryBuilder()
      .update(ContactEntity)
      .set({ read: true })
      .where('read = :read', { read: false })
      .execute();

    const count = result.affected || 0;
    this.logger.log(`Marked ${count} messages as read`);
    return { message: `${count} message(s) marked as read.`, count };
  }

  async remove(id: string): Promise<{ message: string }> {
    const contact = await this.findOne(id);
    await this.contactRepo.remove(contact);
    this.logger.log(`Contact deleted: ${id}`);
    return { message: `Contact message from "${contact.fullName}" deleted successfully.` };
  }

  async getStats(): Promise<{
    total: number;
    unread: number;
    starred: number;
    read: number;
  }> {
    const total = await this.contactRepo.count();
    const unread = await this.contactRepo.count({ where: { read: false } });
    const starred = await this.contactRepo.count({ where: { starred: true } });
    return { total, unread, starred, read: total - unread };
  }
}
