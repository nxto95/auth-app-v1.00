import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { Trim } from '../utils/trim';

export class LoginDto {
  @Trim()
  @IsEmail()
  @IsNotEmpty()
  email: string;
  @IsNotEmpty()
  @MinLength(8)
  password: string;
}
