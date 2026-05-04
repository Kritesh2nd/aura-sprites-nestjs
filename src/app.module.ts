import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import {
  appConfig,
  dbConfig,
  jwtConfig,
  adminConfig,
} from './config/configuration';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { BrandModule } from './brand/brand.module';
import { SpiritModule } from './spirit/spirit.module';
import { DirectorModule } from './director/director.module';
import { ContactModule } from './contact/contact.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, dbConfig, jwtConfig, adminConfig],
      envFilePath: ['.env'],
    }),
    DatabaseModule,
    AuthModule,
    BrandModule,
    SpiritModule,
    DirectorModule,
    ContactModule,
  ],
  providers: [
    // Global exception filter
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
    // Global JWT guard — @Public() decorator bypasses it
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    // Global validation pipe
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true, // strip unknown properties
        forbidNonWhitelisted: true,
        transform: true, // auto-transform payloads to DTO types
        transformOptions: {
          enableImplicitConversion: true,
        },
      }),
    },
  ],
})
export class AppModule {}
