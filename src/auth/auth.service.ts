import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
  @InjectRepository(User)
  private readonly userRepo: Repository<User>,
  private readonly jwtService: JwtService,
) {}

  async signup(email: string, password: string) {
    const existingUser = await this.userRepo.findOne({ where: { email } });

    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.userRepo.create({
      email,
      password: hashedPassword,
      role: 'user',
    });

    return this.userRepo.save(user);
  }

  async login(email: string, password: string) {
  const user = await this.userRepo.findOne({ where: { email } });

  if (!user) {
    throw new BadRequestException('Invalid credentials');
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new BadRequestException('Invalid credentials');
  }

  const token = this.jwtService.sign({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  return {
    access_token: token,
  };
}

}
