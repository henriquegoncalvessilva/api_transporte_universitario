import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
import { UserRepository } from '../repositories/users.repository';
@Injectable()
export class UsersFindByIdUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string): Promise<UsersFindResponseDto> {
    const response = await this.userRepository.findById(id);

    if (!response) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return response;
  }
}
