import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SpiritEntity } from './spirit.entity';
import { SpiritService } from './spirit.service';
import { SpiritController } from './spirit.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SpiritEntity])],
  providers: [SpiritService],
  controllers: [SpiritController],
  exports: [SpiritService],
})
export class SpiritModule {}
