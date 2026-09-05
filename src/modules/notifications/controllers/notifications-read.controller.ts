import { BadRequestException, Controller, Get, Param } from '@nestjs/common';
import { NotificationsReadUseCase } from '../useCases/notifications-read.useCase';

@Controller('notifications')
export class NotificationsReadController {
  constructor(
    private readonly notificationReadUseCase: NotificationsReadUseCase,
  ) {}

  @Get(':id/read')
  async readNotification(@Param('id') id: string) {
    if (!id) {
      throw new BadRequestException(
        'Algo deu errado ao tentar marcar a notificação como lida',
      );
    }
    return this.notificationReadUseCase.execute(id);
  }
}
