import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DirectorEntity } from './director.entity';
import { DirectorService } from './director.service';
import { DirectorController } from './director.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DirectorEntity])],
  providers: [DirectorService],
  controllers: [DirectorController],
  exports: [DirectorService],
})
export class DirectorModule {}
