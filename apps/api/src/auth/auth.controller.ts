import { Controller, Post, Body, Get, UseGuards, BadRequestException } from '@nestjs/common';
import { z } from 'zod';
import { AuthService } from './auth.service';
import { CurrentUser } from './current-user.decorator';
import { JwtGuard } from './jwt.guard';
import { loginSchema } from '@chip/validation';
import type { JwtUser } from './current-user.decorator';
import type { LoginResponse } from '@chip/contracts';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: unknown): Promise<LoginResponse> {
    try {
      const dto = loginSchema.parse(body);
      return this.authService.login(dto.email, dto.password);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new BadRequestException({ message: 'Validation failed', details: error.flatten() });
      }
      throw error;
    }
  }

  @Get('me')
  @UseGuards(JwtGuard)
  async me(@CurrentUser() user: JwtUser) {
    return this.authService.me(user.sub);
  }
}