import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
import { FindByEmailUserRepository } from '../repositories/users-findByEmail.repository';
@Injectable()
export class UsersFindByEmailUseCase {
  constructor(private readonly userRepository: FindByEmailUserRepository) {}

  async execute(email: string): Promise<UsersFindResponseDto> {
    const response = await this.userRepository.findByEmail(email);
    if (!response) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return response;
  }
}
