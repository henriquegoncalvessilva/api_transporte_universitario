// src/modules/notifications/controllers/notifications.controller.ts
import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { NotificationsFindAllUseCase } from '../useCases/notifications-findAll.useCase';

@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly notificationsFindAll: NotificationsFindAllUseCase,
  ) {}

  @Get()
  async findAll(@Query('userId') userId: string) {
    if (!userId) {
      throw new BadRequestException(
        'Algo de errado aconteceu. Verifique as informações fornecidas e tente novamente.',
      );
    }

    const notifications = await this.notificationsFindAll.execute({ userId });

    return {
      total: notifications.length,
      notifications,
    };
  }
}
