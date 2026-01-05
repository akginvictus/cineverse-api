import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Actor } from './entities/actor.entity';
import { CreateActorDto } from './dto/create-actor.dto';

@Injectable()
export class ActorsService {
  constructor(
    @InjectRepository(Actor)
    private readonly actorRepo: Repository<Actor>,
  ) {}

  create(dto: CreateActorDto) {
    try {
      const actor = this.actorRepo.create({
        name: dto.name,
      });
      return this.actorRepo.save(actor);
    } catch (error) {
      console.error('ACTOR CREATE ERROR:', error);
      throw new InternalServerErrorException();
    }
  }

  findAll() {
    return this.actorRepo.find();
  }

  findOne(id: number) {
    return this.actorRepo.findOne({ where: { id } });
  }
}
