import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { plotStorage, projectStorage } from 'src/common/multer.config';
// import { projectStorage, plotStorage } from './storage';

@Controller('images')
export class ImagesController {

  // Upload Project Image
  @Post('upload/project')
  @UseInterceptors(FileInterceptor('image', { storage: projectStorage }))
  uploadProject(@UploadedFile() file: Express.Multer.File) {
    if (!file) return { message: 'No file uploaded' };
    return { message: 'Project image uploaded', filename: file.filename };
  }

  // Upload Plot Image
  @Post('upload/plot')
  @UseInterceptors(FileInterceptor('image', { storage: plotStorage }))
  uploadPlot(@UploadedFile() file: Express.Multer.File) {
    if (!file) return { message: 'No file uploaded' };
    return { message: 'Plot image uploaded', filename: file.filename };
  }
}
