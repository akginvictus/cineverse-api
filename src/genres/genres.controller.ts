import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { GenresService } from './genres.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';


@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @UseGuards(AuthGuard('jwt'))
  @ApiBody({
    schema: {
      example: {
        name: 'Sci-Fi',
      },
    },
  })
  create(@Body() body: CreateGenreDto) {
    return this.genresService.create(body);
  }

  @Get()
  findAll() {
    return this.genresService.findAll();
  }
}
