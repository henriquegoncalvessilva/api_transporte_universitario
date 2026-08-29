import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserRepository } from './repositories/users.repository';
import { CreateUserUseCase } from './useCases/users-create.useCase';
import { UsersFindAllUseCase } from './useCases/users-findAll.useCase';
import { UsersFindByIdUseCase } from './useCases/users-findById.useCase';
import { UsersFindByEmailUseCase } from './useCases/users-findByEmail.useCase';
import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [UsersController],
  providers: [
    PrismaService,
    UserRepository,
    CreateUserUseCase,
    UsersFindAllUseCase,
    UsersFindByIdUseCase,
    UsersFindByEmailUseCase,
  ],
})
export class UsersModule {}
