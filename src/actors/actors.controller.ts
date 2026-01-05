import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { ActorsService } from './actors.service';
import { CreateActorDto } from './dto/create-actor.dto';

@ApiTags('actors')
@ApiBearerAuth('jwt')
@Controller('actors')
export class ActorsController {
  constructor(private readonly actorsService: ActorsService) {}

  
  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() body: CreateActorDto) {
    return this.actorsService.create(body);
  }

  
  @Get()
  findAll() {
    return this.actorsService.findAll();
  }
}
