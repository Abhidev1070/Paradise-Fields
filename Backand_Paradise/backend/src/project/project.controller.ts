import { Controller, Get, Post, Body, Query, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ProjectService } from './project.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { projectStorage } from 'src/common/multer.config';
import { FilterProjectDto } from './dto/filter-project.dto';

@Controller('projects')
export class ProjectController {
  constructor(private service: ProjectService) {}

  // 🔹 GET all projects with optional filters
  @Get()
  getAll(@Query() filter: FilterProjectDto) {
    return this.service.findAll(filter); // updated to accept filters
  }

  // 🔹 POST project without file
  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  // 🔹 POST project with image upload
  @Post('upload')
  @UseInterceptors(FileInterceptor('image', { storage: projectStorage }))
  uploadProject(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any
  ) {
    return this.service.create({
      ...body,
      image: file.filename
    });
  }
}
