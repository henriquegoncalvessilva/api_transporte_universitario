import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersFindByEmailUseCase } from './useCases/users-findByEmail.useCase';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateUserUseCase } from './useCases/users-create.useCase';
import { CreateUserResponseDto } from './dto/create-user-response.dto';
import { UsersFindAllUseCase } from './useCases/users-findAll.useCase';
import { UsersFindByIdUseCase } from './useCases/users-findById.useCase';

@Controller('users')
export class UsersController {
  constructor(
    private readonly userCreateUseCase: CreateUserUseCase,
    private readonly usersFindAllUseCase: UsersFindAllUseCase,
    private readonly usersFindByIdUseCase: UsersFindByIdUseCase,
    private readonly usersFindByEmailUseCase: UsersFindByEmailUseCase,
  ) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto): Promise<CreateUserResponseDto> {
    return this.userCreateUseCase.execute(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersFindAllUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersFindByIdUseCase.execute(id);
  }

  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.usersFindByEmailUseCase.execute(email);
  }
}
