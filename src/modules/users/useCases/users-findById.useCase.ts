import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
import { findByIdUsersRepository } from '../repositories/users-findById.repository';
@Injectable()
export class UsersFindByIdUseCase {
  constructor(private readonly userRepository: findByIdUsersRepository) {}

  async execute(id: string): Promise<UsersFindResponseDto> {
    const response = await this.userRepository.findById(id);

    if (!response) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return response;
  }
}
