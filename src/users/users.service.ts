import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { QueryFailedError, Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}

  async findByEmail(
    email: string,
    withPassword: boolean = false,
  ): Promise<User | null> {
    return this.userRepo.findOne({
      where: { email },
      select: withPassword
        ? ['id', 'email', 'role', 'password']
        : ['id', 'email', 'role'],
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepo.findOneBy({ id });
  }

  async create(email: string, password: string): Promise<User> {
    const user = this.userRepo.create({ email, password });
    try {
      return await this.userRepo.save(user);
    } catch (error) {
      this.handleDatabaseError(error);
    }
  }

  private handleDatabaseError(error: unknown): never {
    if (error instanceof QueryFailedError) {
      if ((error as any).code === '23505') {
        if ((error as any).detail.includes('email')) {
          throw new ConflictException('Email already exists');
        }
      }
    }
    throw error;
  }
}
