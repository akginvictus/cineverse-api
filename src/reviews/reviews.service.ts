import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { Movie } from '../movies/entities/movie.entity';
import { User } from '../users/entities/user.entity';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepo: Repository<Review>,

    @InjectRepository(Movie)
    private readonly movieRepo: Repository<Movie>,
  ) {}

  async create(dto: CreateReviewDto, user: User) {
    const movie = await this.movieRepo.findOne({
      where: { id: dto.movieId },
    });

    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    await this.reviewRepo.insert({
      rating: dto.rating,
      comment: dto.comment,
      movie,
      user,
    });

    return { message: 'Review created' };
  }

  findAll() {
    return this.reviewRepo.find({
      relations: ['movie', 'user'],
    });
  }
}
