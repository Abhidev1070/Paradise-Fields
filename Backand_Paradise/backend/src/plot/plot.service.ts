import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Plot } from './plot.entity/plot.entity';
import { Repository } from 'typeorm';
import { Project } from 'src/project/entities/project.entity';

@Injectable()
export class PlotService {

  constructor(
    @InjectRepository(Plot)
    private plotRepo: Repository<Plot>,

    @InjectRepository(Project)
    private projectRepo: Repository<Project>,
  ) {}

  async create(data: any) {
    const project = await this.projectRepo.findOne({
      where: { id: data.projectId }
    });

    const plot = this.plotRepo.create({
      ...data,
      project
    });

    return this.plotRepo.save(plot);
  }

  findAll() {
    return this.plotRepo.find({
      relations: ['project']
    });
  }

  remove(id: number) {
    return this.plotRepo.delete(id);
  }
}
