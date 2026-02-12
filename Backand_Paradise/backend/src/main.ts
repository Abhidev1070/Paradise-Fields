import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors(); // React connect karega

  await app.listen(3001);
  console.log('Backend running → http://localhost:3001');
}
bootstrap();
