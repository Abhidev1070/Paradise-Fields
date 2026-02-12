import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';

@Injectable()
export class ProjectService {

  constructor(
    @InjectRepository(Project)
    private repo: Repository<Project>,
  ) {}

  create(data) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find();
  }
}
