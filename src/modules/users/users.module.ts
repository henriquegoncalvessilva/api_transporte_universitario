import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { UsersCreaterController } from './controllers/users-creater.controller';
import { UsersFindAllController } from './controllers/users-findAll.controller';
import { UsersFindByIdController } from './controllers/users-findById.controller';
import { UsersFindByEmailController } from './controllers/users-findByEmail.controller';
import { UsersFindAllRepository } from './repositories/users-findAll.repository';
import { CreateUserUseCase } from './useCases/users-create.useCase';
import { UsersFindAllUseCase } from './useCases/users-findAll.useCase';
import { UsersFindByEmailUseCase } from './useCases/users-findByEmail.useCase';
import { UsersFindByIdUseCase } from './useCases/users-findById.useCase';
import { CreateUsersRepositoy } from './repositories/users-create.repository';
import { findByIdUsersRepository } from './repositories/users-findById.repository';
import { FindByEmailUserRepository } from './repositories/users-findByEmail.repository';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [UsersCreaterController, UsersFindAllController, UsersFindByIdController, UsersFindByEmailController],
  providers: [
    CreateUsersRepositoy,
    UsersFindAllRepository,
    findByIdUsersRepository,
    FindByEmailUserRepository,
    CreateUserUseCase,
    UsersFindAllUseCase,
    UsersFindByIdUseCase,
    UsersFindByEmailUseCase,
  ],
})
export class UsersModule {}
