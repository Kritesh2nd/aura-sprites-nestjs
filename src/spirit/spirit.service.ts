import {
  Injectable,
  NotFoundException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SpiritEntity } from './spirit.entity';
import { CreateSpiritDto, UpdateSpiritDto } from './dto/spirit.dto';

@Injectable()
export class SpiritService {
  private readonly logger = new Logger(SpiritService.name);

  constructor(
    @InjectRepository(SpiritEntity)
    private readonly spiritRepo: Repository<SpiritEntity>,
  ) {}

  async create(dto: CreateSpiritDto): Promise<SpiritEntity> {
    const slugExists = await this.spiritRepo.findOne({
      where: { slug: dto.slug },
    });
    if (slugExists) {
      throw new ConflictException(
        `A spirit with slug "${dto.slug}" already exists.`,
      );
    }
    const spirit = this.spiritRepo.create(dto);
    const saved = await this.spiritRepo.save(spirit);
    this.logger.log(`Spirit created: ${saved.id} (${saved.slug})`);
    return saved;
  }

  async findAll(): Promise<SpiritEntity[]> {
    return this.spiritRepo.find({ order: { createdAt: 'ASC' } });
  }

  async findOne(id: string): Promise<SpiritEntity> {
    const spirit = await this.spiritRepo.findOne({ where: { id } });
    if (!spirit) {
      throw new NotFoundException(`Spirit with id "${id}" not found.`);
    }
    return spirit;
  }

  async findBySlug(slug: string): Promise<SpiritEntity> {
    const spirit = await this.spiritRepo.findOne({ where: { slug } });
    if (!spirit) {
      throw new NotFoundException(`Spirit with slug "${slug}" not found.`);
    }
    return spirit;
  }

  async update(id: string, dto: UpdateSpiritDto): Promise<SpiritEntity> {
    const spirit = await this.findOne(id);

    // Check slug uniqueness if being changed
    if (dto.slug && dto.slug !== spirit.slug) {
      const slugExists = await this.spiritRepo.findOne({
        where: { slug: dto.slug },
      });
      if (slugExists) {
        throw new ConflictException(
          `A spirit with slug "${dto.slug}" already exists.`,
        );
      }
    }

    Object.assign(spirit, dto);
    const updated = await this.spiritRepo.save(spirit);
    this.logger.log(`Spirit updated: ${id}`);
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const spirit = await this.findOne(id);
    await this.spiritRepo.remove(spirit);
    this.logger.log(`Spirit deleted: ${id}`);
    return { message: `Spirit "${spirit.name}" deleted successfully.` };
  }
}
