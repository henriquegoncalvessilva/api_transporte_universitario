import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserRepository } from './repositories/users.repository';
import { CreateUserUseCase } from './useCases/create.users.useCase';

@Module({
  controllers: [UsersController],
  providers: [PrismaService, UserRepository, CreateUserUseCase],
})
export class UsersModule {}
