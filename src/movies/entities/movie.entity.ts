import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Actor } from '../../actors/entities/actor.entity';
import { Genre } from '../../genres/entities/genre.entity';

@Entity()
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column()
  releaseDate: string;

  @ManyToMany(() => Actor, { cascade: true })
  @JoinTable()
  actors: Actor[];

  @ManyToMany(() => Genre, { cascade: true })
  @JoinTable()
  genres: Genre[];
}
