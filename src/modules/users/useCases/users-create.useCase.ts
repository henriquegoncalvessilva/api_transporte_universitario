import { Injectable } from '@nestjs/common';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
import { UsersAlreadyExistException } from '../exceptions/users-already-exists.exception';
import { CreateUserRequest } from '../dto/create-user-request.dto';
import { CreateUsersRepositoy } from '../repositories/users-create.repository';
@Injectable()
export class CreateUserUseCase {
  constructor(private readonly createUsersRepository: CreateUsersRepositoy) {}

  async execute(data: CreateUserRequest): Promise<CreateUserResponseDto> {
    const userExists = await this.createUsersRepository.create(data)

    if (userExists) {
      throw new UsersAlreadyExistException('User already exists');
    }

    return this.createUsersRepository.create(data);
  }
}
