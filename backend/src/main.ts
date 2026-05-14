import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Prueba Técnica API')
    .setDescription('Enpoints')
    .setVersion('1.0')
    // .addTag('PT')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('endpoints', app, documentFactory);

  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Server is running on port ${process.env.PORT ?? 3000}`);
  console.log(`Aplicación REST corriendo en: ${await app.getUrl()}`);
  console.log(`Swagger Ui dis ponible en /endpoints`);
}
bootstrap();
