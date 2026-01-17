<!-- Phase 1: Project setup -->

Install NestJS CLI --

Create new NestJS project --

Install core dependencies --

@nestjs/typeorm --

typeorm --

pg --

@nestjs/jwt --

passport --

passport-jwt --

argon2 --

@nestjs/config --

class-validator --

class-transformer --

Create .env file --

Add database + JWT environment variables --

Enable ConfigModule globally --

 <!-- Phase 2: Database & TypeORM -->

Configure TypeOrmModule.forRootAsync

Connect to PostgreSQL via DATABASE_URL

Disable synchronize (production-safe)

Enable autoLoadEntities

<!-- Phase 3: Users domain (UsersModule) Structure -->

Create users module

Create User entity

Create Role enum

Entity

id (UUID)

email (unique)

password (hashed)

role (USER / ADMIN)

createdAt

Service

Implement findByEmail

Implement findById

Implement create (bcrypt hashing)

Module

Register entity with TypeOrmModule.forFeature

Export UsersService

<!-- Phase 4: Authentication domain (AuthModule) Structure -->

Create auth module

Create AuthService

Create AuthController

Create JwtStrategy

<!-- Phase 5: JWT setup -->

Define JWT payload interface (sub, role)

Configure JwtModule.registerAsync

Set JWT_SECRET

Set JWT_EXPIRES_IN

Use Bearer token extraction

<!-- Phase 6: AuthService logic -->

Implement validateUser

Compare passwords using bcrypt

Implement login (sign JWT)

Implement register (create + auto-login)

Keep payload minimal (id + role only)

<!-- Phase 7: Authentication guard -->

Create JwtAuthGuard

Extend AuthGuard('jwt')

Ensure req.user is populated

<!-- Phase 8: Role-based authorization Decorator -->

Create @Roles() decorator

Store roles in metadata

Guard

Create RolesGuard

Read roles using Reflector

Compare user role with allowed roles

Allow access if no roles defined

<!-- Phase 9: Controllers AuthController -->

POST /auth/register

POST /auth/login

Validate credentials

Return access token only

UsersController

Protect controller with JwtAuthGuard

Apply RolesGuard

Create GET /users/me

Create GET /users/admin

Restrict admin route to ADMIN

<!-- Phase 10: Module wiring -->

Import UsersModule into AuthModule

Register PassportModule

Provide JwtStrategy

Provide JwtAuthGuard

Provide RolesGuard

Register controllers

<!-- Phase 11: Validation & security hardening -->

Add DTOs with class-validator

Enable global ValidationPipe

Remove password from responses

Enforce unique email constraint

Handle invalid token errors

Handle expired token errors

<!-- Phase 12: Verification -->

Register user

Login user

Receive JWT

Access protected route

Block unauthenticated access

Block unauthorized role access

<!-- Phase 13: Production readiness (optional but expected) -->

Refresh tokens

Token rotation

Account lockout

Audit logging

E2E tests

Migration scripts

CI pipeline
