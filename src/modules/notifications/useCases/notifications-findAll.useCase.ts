import { Injectable } from '@nestjs/common';
import { NotificationsFindAllRepository } from '../repositories/notifications-findAll.repository';

interface NotificationsFindAllRequest {
  userId: string;
}

@Injectable()
export class NotificationsFindAllUseCase {
  constructor(
    private readonly notificationFindAllRepository: NotificationsFindAllRepository,
  ) {}

  async execute(userId: NotificationsFindAllRequest) {
    return this.notificationFindAllRepository.execute(userId);
  }
}
