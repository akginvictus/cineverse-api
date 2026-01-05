import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private readonly moviesRepo: Repository<Movie>,
  ) {}

  create(movie: Partial<Movie>) {
    return this.moviesRepo.save(movie);
  }

  findAll() {
    return this.moviesRepo.find({
      relations: ['actors', 'genres'],
    });
  }

  findOne(id: number) {
    return this.moviesRepo.findOne({
      where: { id },
      relations: ['actors', 'genres'],
    });
  }
}
