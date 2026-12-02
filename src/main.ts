import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module';
import { ConfigService } from '@nestjs/config';
import { VersioningType } from '@nestjs/common';
import { CustomLogger } from './common/logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
    bufferLogs: true, // Буферизировать логи до того как будет загружен наш логгер
  });

  app.useLogger(new CustomLogger());

  const config = app.get(ConfigService);

  app.enableVersioning({
    // type: VersioningType.HEADER,
    // header: 1,
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.enableCors({
    origin: config.getOrThrow<string>('ALLOWED_ORIGINS').split(','),
    credentials: true, // Разрешение отправку куков или заголовков
    methods: 'GET,POST,PUT,DELETE',
    exposedHeaders: ['Set-Cookie'],
    allowedHeaders: ['*'], // Все заголовки
  });

  // const config = new DocumentBuilder()
  //   .setTitle('Nest Js Course Api')
  //   .setDescription('Api documentation')
  //   .build();

  // const document = SwaggerModule.createDocument(app, config);

  // SwaggerModule.setup('/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
