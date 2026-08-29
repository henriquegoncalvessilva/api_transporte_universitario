import { Body, Controller, Post } from '@nestjs/common';
import { LoginDTO } from './dto/auth-login.dto.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post()
  login(@Body() loginDTO: LoginDTO) {
    console.log('loginDTO', loginDTO);
    return this.authService.login(loginDTO);
  }
}
