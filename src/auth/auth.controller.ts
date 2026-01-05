import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiBody({
    schema: {
      example: {
        email: 'user@test.com',
        password: 'password123',
      },
    },
  })
  signup(@Body() body: SignupDto) {
    return this.authService.signup(body.email, body.password);
  }

  @Post('login')
  @ApiBody({
    schema: {
      example: {
        email: 'user@test.com',
        password: 'password123',
      },
    },
  })
  login(@Body() body: SignupDto) {
    return this.authService.login(body.email, body.password);
  }
}
