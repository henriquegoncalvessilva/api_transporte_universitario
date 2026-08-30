import { Injectable } from '@nestjs/common';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
import { UsersFindAllRepository } from '../repositories/users-findAll.repository';
@Injectable()
export class UsersFindAllUseCase {
  constructor(private readonly usersFindAllRepository: UsersFindAllRepository) {}

  async execute(): Promise<UsersFindResponseDto[]> {
    return this.usersFindAllRepository.execute();
  }
}
