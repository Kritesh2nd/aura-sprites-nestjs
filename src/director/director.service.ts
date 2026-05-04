import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DirectorEntity } from './director.entity';
import { CreateDirectorDto, UpdateDirectorDto } from './dto/director.dto';

@Injectable()
export class DirectorService {
  private readonly logger = new Logger(DirectorService.name);

  constructor(
    @InjectRepository(DirectorEntity)
    private readonly directorRepo: Repository<DirectorEntity>,
  ) {}

  async create(dto: CreateDirectorDto): Promise<DirectorEntity> {
    const director = this.directorRepo.create(dto);
    const saved = await this.directorRepo.save(director);
    this.logger.log(`Director created: ${saved.id} — ${saved.name}`);
    return saved;
  }

  async findAll(): Promise<DirectorEntity[]> {
    return this.directorRepo.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<DirectorEntity> {
    const director = await this.directorRepo.findOne({ where: { id } });
    if (!director) {
      throw new NotFoundException(`Director with id "${id}" not found.`);
    }
    return director;
  }

  async update(id: number, dto: UpdateDirectorDto): Promise<DirectorEntity> {
    const director = await this.findOne(id);
    Object.assign(director, dto);
    const updated = await this.directorRepo.save(director);
    this.logger.log(`Director updated: ${id}`);
    return updated;
  }

  async remove(id: number): Promise<{ message: string }> {
    const director = await this.findOne(id);
    await this.directorRepo.remove(director);
    this.logger.log(`Director deleted: ${id}`);
    return { message: `Director "${director.name}" deleted successfully.` };
  }
}
