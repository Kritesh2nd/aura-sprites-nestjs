import { NestFactory, Reflector } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug'],
  });

  const configService = app.get(ConfigService);

  const port = configService.get<number>('app.port') || 3001;
  const nodeEnv = configService.get<string>('app.nodeEnv') || 'development';
  const frontendUrl =
    configService.get<string>('app.frontendUrl') || 'http://localhost:3000';

  // ── CORS ─────────────────────────────────────────────
  app.enableCors({
    origin: [frontendUrl, 'http://localhost:3000', 'http://localhost:3001'],
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  // ── Global prefix ─────────────────────────────────────
  app.setGlobalPrefix('api/v1');

  // ── Swagger (dev only) ────────────────────────────────
  if (nodeEnv !== 'production') {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('AURA Spirits API')
      .setDescription(
        'REST API for AURA Spirits website — Brand, Spirits, Directors, Contacts & Auth',
      )
      .setVersion('1.0')
      .addBearerAuth()
      .addTag('Auth', 'Login and profile endpoints')
      .addTag('Brand', 'Brand identity management')
      .addTag('Spirits', 'Spirit catalog management')
      .addTag('Directors', 'Board of directors management')
      .addTag('Contacts', 'Contact form messages')
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('api/docs', app, document, {
      swaggerOptions: {
        persistAuthorization: true,
        tagsSorter: 'alpha',
        operationsSorter: 'alpha',
      },
    });

    logger.log(`Swagger docs: http://localhost:${port}/api/docs`);
  }

  await app.listen(port);
  logger.log(`🚀 AURA API running in [${nodeEnv}] mode on port ${port}`);
  logger.log(`Base URL: http://localhost:${port}/api/v1`);

  console.log('\n Aura Spirits \n');
}

bootstrap().catch((err) => {
  console.error('Failed to start application:', err);
  process.exit(1);
});
