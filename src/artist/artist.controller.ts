import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ArtistService } from './artist.service';
import { ArtistDto } from './dto/artist.dto';

@Controller('artist')
export class ArtistController {
  constructor(private readonly artistService: ArtistService) {}

  @Get()
  findAll() {
    return this.artistService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.artistService.findById(id);
  }

  @Post()
  create(@Body() dto: ArtistDto) {
    return this.artistService.create(dto);
  }
}
