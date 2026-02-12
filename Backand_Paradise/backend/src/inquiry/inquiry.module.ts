import { Module } from '@nestjs/common';
import { InquiryService } from './inquiry.service';
import { InquiryController } from './inquiry.controller';
import { Inquiry } from './inquiry.entity/inquiry.entity';
import { Project } from 'src/project/entities/project.entity';
import { Plot } from 'src/plot/plot.entity/plot.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Inquiry, Project, Plot])],
  controllers: [InquiryController],
  providers: [InquiryService],
})
export class InquiryModule {}
