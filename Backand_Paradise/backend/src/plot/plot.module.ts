import { Module } from '@nestjs/common';
import { PlotService } from './plot.service';
import { PlotController } from './plot.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from 'src/project/entities/project.entity';
import { Plot } from './plot.entity/plot.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Plot, Project])],
  controllers: [PlotController],
  providers: [PlotService],
})
export class PlotModule {}
