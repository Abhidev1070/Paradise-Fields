import { Controller, Get, Post, Body, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ProjectService } from './project.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { projectStorage } from 'src/common/multer.config';

@Controller('projects')
export class ProjectController {

  constructor(private service: ProjectService) {}

  @Get()
  getAll() {
    return this.service.findAll();
  }

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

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
