import { Role } from 'src/users/types/role.enum';

export interface IJwtPayload {
  sub: string;
  role: Role;
}
