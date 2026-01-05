import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Genre } from './entities/genre.entity';
import { CreateGenreDto } from './dto/create-genre.dto';

@Injectable()
export class GenresService {
  constructor(
    @InjectRepository(Genre)
    private readonly genreRepo: Repository<Genre>,
  ) {}

  create(dto: CreateGenreDto) {
    try {
      const genre = this.genreRepo.create({
        name: dto.name,
      });

      return this.genreRepo.save(genre);
    } catch (e) {
      console.error(e);
      throw new InternalServerErrorException();
    }
  }

  findAll() {
    return this.genreRepo.find();
  }
}
