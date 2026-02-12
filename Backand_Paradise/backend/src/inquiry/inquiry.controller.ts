import { Controller, Post, Body, Get } from '@nestjs/common';
import { InquiryService } from './inquiry.service';

@Controller('inquiries')
export class InquiryController {

  constructor(private service: InquiryService) {}

  // public submit form
  @Post()
  create(@Body() body:any) {
    return this.service.create(body);
  }

  // admin view inquiries
  @Get()
  findAll() {
    return this.service.findAll();
  }
}
