import { Module } from '@nestjs/common';
import { JwtStrategy } from './guards/jwt.strategy';

@Module({
  providers: [JwtStrategy],
})
export class CommonModule {}
