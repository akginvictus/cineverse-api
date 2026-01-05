import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { UsersModule } from './users/users.module';
import { MoviesModule } from './movies/movies.module';
import { ActorsModule } from './actors/actors.module';
import { GenresModule } from './genres/genres.module';
import { ReviewsModule } from './reviews/reviews.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'abhismac',
      password: '',
      database: 'cineverse',
      autoLoadEntities: true,
      synchronize: true, // allowed for exam
    }),

    AuthModule,
    UsersModule,
    MoviesModule,
    ActorsModule,
    GenresModule,
    ReviewsModule,
  ],
})
export class AppModule {}
