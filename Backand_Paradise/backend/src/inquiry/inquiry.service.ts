import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inquiry } from './inquiry.entity/inquiry.entity';
import { Project } from 'src/project/entities/project.entity';
import { Plot } from 'src/plot/plot.entity/plot.entity';


@Injectable()
export class InquiryService {

  constructor(
    @InjectRepository(Inquiry)
    private inquiryRepo: Repository<Inquiry>,

    @InjectRepository(Project)
    private projectRepo: Repository<Project>,

    @InjectRepository(Plot)
    private plotRepo: Repository<Plot>,
  ) {}

  async create(data: any) {

    const project = data.projectId
      ? await this.projectRepo.findOne({ where:{ id:data.projectId }})
      : null;

    const plot = data.plotId
      ? await this.plotRepo.findOne({ where:{ id:data.plotId }})
      : null;

    const inquiry = this.inquiryRepo.create({
    name: data.name,
    phone: data.phone,
    email: data.email,
    message: data.message,
    project,
    plot
    } as Partial<Inquiry>);


    return this.inquiryRepo.save(inquiry);
  }

  findAll() {
    return this.inquiryRepo.find({
      relations: ['project','plot']
    });
  }
}
