import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProjectModule } from './project/project.module';
import { AuthModule } from './auth/auth.module';
import { PlotModule } from './plot/plot.module';
import { InquiryModule } from './inquiry/inquiry.module';
import { ImagesModule } from './images/images.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // har jagah env use kar sakte ho
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get<number>('DB_PORT')),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('P_PASSWORD'),
        database: config.get<string>('P_NAME'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    ProjectModule,
    AuthModule,
    PlotModule,
    InquiryModule,
    ImagesModule,
  ],
})
export class AppModule {}
