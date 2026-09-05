import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class NotificationsReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async execute(notificationId: string) {
    const hasNotification = await this.prisma.notification.findUnique({
      where: { id: notificationId },
    });
    if (!hasNotification) {
      throw new NotFoundException(
        'Algo deu errado ao tentar marcar a notificação como lida',
      );
    }
    return this.prisma.notification.update({
      where: { id: notificationId },
      data: { isRead: true },
    });
  }
}
