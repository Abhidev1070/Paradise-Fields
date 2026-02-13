import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { FilterProjectDto } from './dto/filter-project.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project)
    private repo: Repository<Project>,
  ) {}

  create(data) {
    return this.repo.save(data);
  }

  async findAll(filter?: FilterProjectDto) {
    const query = this.repo.createQueryBuilder('project');

    if (filter) {
      if (filter.location) {
        query.andWhere('project.location ILIKE :location', { location: `%${filter.location}%` });
      }
      if (filter.priceMin !== undefined) {
        query.andWhere('project.price >= :priceMin', { priceMin: filter.priceMin });
      }
      if (filter.priceMax !== undefined) {
        query.andWhere('project.price <= :priceMax', { priceMax: filter.priceMax });
      }
      if (filter.category) {
        query.andWhere('project.category = :category', { category: filter.category });
      }
      if (filter.available !== undefined) {
        query.andWhere('project.available = :available', { available: filter.available });
      }
    }

    return query.getMany();
  }
}
