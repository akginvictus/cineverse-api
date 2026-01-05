import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Movie } from '../../movies/entities/movie.entity';
import { User } from '../../users/entities/user.entity';

@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  rating: number;

  @Column()
  comment: string;

  @ManyToOne(() => Movie, { eager: true })
  @JoinColumn()
  movie: Movie;

  @ManyToOne(() => User, { nullable: true, eager: true })
  @JoinColumn()
  user: User | null;
}
