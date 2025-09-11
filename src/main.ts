import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, BadRequestException } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import expressBasicAuth from 'express-basic-auth';
import { WinstonModule } from 'nest-winston';
import { winstonConfig } from './common/logger/winston.logger';
import { AllExceptionsFilter } from './common/errors/error.handling';

async function start() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger(winstonConfig), // Winston global logger
  });

  // Basic Auth for Swagger
  app.use(
    ['/docs'],
    expressBasicAuth({
      users: { superadmin: 'strong2025' },
      challenge: true,
    }),
  );

  // Cookie parser
  app.use(cookieParser());

  // Global prefix
  app.setGlobalPrefix('api');

  app.useGlobalFilters(new AllExceptionsFilter());

  // ValidationPipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // CORS
  const allowedOrigins = [
    'http://localhost:8000',
    'http://localhost:3000',
    'http://localhost:5173',
  ];

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new BadRequestException('Not allowed by CORS'));
      }
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('IELTS Speaking Project')
    .setDescription('REST API for IELTS Speaking')
    .setVersion('1.0')
    .addTag('NestJS, TypeORM, Swagger')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  // Port
  const PORT = Number(process.env.PORT) || 3030;
  await app.listen(PORT);
  console.log(`Server running at http://localhost:${PORT}`);
}

start();
