import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dtos/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() { email, password }: LoginDto) {
    const token = await this.authService.register(email, password);
    return {
      success: true,
      message: 'User registered successfully',
      token,
    };
  }
  @Post('login')
  async login(@Body() { email, password }: LoginDto) {
    const token = await this.authService.login(email, password);
    return {
      success: true,
      message: 'User logged in successfully',
      token,
    };
  }
}
