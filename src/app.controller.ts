import { Controller, Get, Param, Version } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
// @Controller({'version: '2})
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/artists/:id')
  async getArtist(@Param('id') id: string) {
    return this.appService.getArtist(id);
  }

  // @Version('2')
  @Get('/albums/:id')
  async getAlbum(@Param('id') id: string) {
    return this.appService.getAlbum(id);
  }

  @Get()
  findAll() {
    return this.appService.hello();
  }
}
