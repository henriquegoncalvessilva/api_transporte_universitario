import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserRepository } from '../repositories/users.repository';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
import { UsersAlreadyExistException } from '../exceptions/users-already-exists.exception';
@Injectable()
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(createUserDto: CreateUserDto): Promise<CreateUserResponseDto> {
    const email: string = createUserDto.email;
    const userExists = await this.userRepository.findByEmail(email);

    if (userExists) {
      throw new UsersAlreadyExistException('User already exists');
    }

    return this.userRepository.create(createUserDto);
  }
}
