import { Controller, Post, Body, Get, Delete, Param, UseInterceptors, UploadedFile } from '@nestjs/common';
import { PlotService } from './plot.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { plotStorage } from 'src/common/multer.config';

@Controller('plots')
export class PlotController {

  constructor(private service: PlotService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.service.remove(id);
  }

  @Post('upload')
@UseInterceptors(FileInterceptor('image', { storage: plotStorage }))
uploadPlot(
  @UploadedFile() file: Express.Multer.File,
  @Body() body: any
) {
  return this.service.create({
    ...body,
    image: file.filename
  });
}

}
