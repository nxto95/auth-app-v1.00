import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { IJwtPayload } from './types/jwt-interface';
import { JwtService } from '@nestjs/jwt';
import argon2 from 'argon2';
import { ConfigService } from '@nestjs/config';
import { Role } from 'src/users/types/role.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<IJwtPayload> {
    const user = await this.usersService.findByEmail(email, true);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const isPasswordMatch = await argon2.verify(user.password, password);
    if (!isPasswordMatch)
      throw new UnauthorizedException('Invalid credentials');
    const payload: IJwtPayload = { sub: user.id, role: user.role as Role };
    return payload;
  }

  async assignToken(payload: IJwtPayload): Promise<string> {
    return this.jwtService.sign(payload);
  }

  async login(email: string, password: string): Promise<string> {
    const payload = await this.validateUser(email, password);
    return await this.assignToken(payload);
  }

  async register(email: string, password: string) {
    const user = await this.usersService.create(email, password);
    return await this.login(email, password);
  }
}
