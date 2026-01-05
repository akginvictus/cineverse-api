import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';

@ApiTags('movies')
@ApiBearerAuth('jwt')
@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @ApiBody({
    schema: {
      example: {
        title: 'Inception',
        description: 'Dream movie',
        releaseDate: '2010',
      },
    },
  })
  create(@Body() body: CreateMovieDto) {
    return this.moviesService.create(body);
  }

 
  @Get()
  findAll() {
    return this.moviesService.findAll();
  }

  
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.moviesService.findOne(+id);
  }
}
