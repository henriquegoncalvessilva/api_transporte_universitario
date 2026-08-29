import { Injectable } from '@nestjs/common';
import { UserRepository } from '../repositories/users.repository';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
import { UsersAlreadyExistException } from '../exceptions/users-already-exists.exception';
import { CreateUserRequest } from '../dto/create-user-request.dto';
@Injectable()
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(data: CreateUserRequest): Promise<CreateUserResponseDto> {
    const userExists = await this.userRepository.findByEmail(data.email);

    if (userExists) {
      throw new UsersAlreadyExistException('User already exists');
    }

    return this.userRepository.create(data);
  }
}
