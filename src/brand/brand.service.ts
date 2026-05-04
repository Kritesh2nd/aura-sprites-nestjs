import {
  Injectable,
  NotFoundException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BrandEntity } from './brand.entity';
import { CreateBrandDto, UpdateBrandDto } from './dto/brand.dto';

@Injectable()
export class BrandService {
  private readonly logger = new Logger(BrandService.name);

  constructor(
    @InjectRepository(BrandEntity)
    private readonly brandRepo: Repository<BrandEntity>,
  ) {}

  async create(dto: CreateBrandDto): Promise<BrandEntity> {
    const existing = await this.brandRepo.count();
    if (existing > 0) {
      throw new ConflictException(
        'A brand already exists. Use the update endpoint to modify it.',
      );
    }
    const brand = this.brandRepo.create(dto);
    const saved = await this.brandRepo.save(brand);
    this.logger.log(`Brand created: ${saved.id}`);
    return saved;
  }

  async findAll(): Promise<BrandEntity[]> {
    return this.brandRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<BrandEntity> {
    const brand = await this.brandRepo.findOne({ where: { id } });
    if (!brand) {
      throw new NotFoundException(`Brand with id "${id}" not found.`);
    }
    return brand;
  }

  async update(id: string, dto: UpdateBrandDto): Promise<BrandEntity> {
    const brand = await this.findOne(id);
    Object.assign(brand, dto);
    const updated = await this.brandRepo.save(brand);
    this.logger.log(`Brand updated: ${id}`);
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const brand = await this.findOne(id);
    await this.brandRepo.remove(brand);
    this.logger.log(`Brand deleted: ${id}`);
    return { message: `Brand "${brand.name}" deleted successfully.` };
  }
}
