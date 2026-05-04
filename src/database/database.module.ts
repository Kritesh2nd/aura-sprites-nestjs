import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BrandEntity } from '../brand/brand.entity';
import { SpiritEntity } from '../spirit/spirit.entity';
import { DirectorEntity } from '../director/director.entity';
import { ContactEntity } from '../contact/contact.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const isProduction =
          configService.get<string>('app.nodeEnv') === 'production';
        return {
          type: 'postgres',
          host: configService.get<string>('database.host'),
          port: configService.get<number>('database.port'),
          username: configService.get<string>('database.username'),
          password: configService.get<string>('database.password'),
          database: configService.get<string>('database.name'),
          entities: [BrandEntity, SpiritEntity, DirectorEntity, ContactEntity],
          // Auto-sync only in dev. In prod use migrations.
          synchronize: !isProduction,
          logging: !isProduction,
          ssl: isProduction ? { rejectUnauthorized: false } : false,
          retryAttempts: 5,
          retryDelay: 3000,
          connectTimeoutMS: 10000,
        };
      },
    }),
  ],
})
export class DatabaseModule {}
