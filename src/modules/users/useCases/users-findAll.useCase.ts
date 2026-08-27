import { Injectable } from '@nestjs/common';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
import { UserRepository } from '../repositories/users.repository';
@Injectable()
export class UsersFindAllUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(): Promise<UsersFindResponseDto[]> {
    return this.userRepository.findAll();
  }
}
