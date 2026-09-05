import { Injectable } from '@nestjs/common';
import { NotificationsReadRepository } from '../repositories/notifications-read.repository';

@Injectable()
export class NotificationsReadUseCase {
  constructor(
    private readonly notificationReadRepository: NotificationsReadRepository,
  ) {}

  async execute(notificationId: string) {
    return this.notificationReadRepository.execute(notificationId);
  }
}
