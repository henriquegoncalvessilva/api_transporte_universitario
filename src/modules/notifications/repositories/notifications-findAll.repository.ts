import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

interface NotificationsFindAllRequest {
  userId: string;
}

@Injectable()
export class NotificationsFindAllRepository {
  constructor(private readonly prisma: PrismaService) {}

  async execute({ userId }: NotificationsFindAllRequest) {
    const hasUser = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!hasUser) {
      throw new NotFoundException(
        'Algo de errado aconteceu. Verifique as informações fornecidas e tente novamente.',
      );
    }

    const notifications = await this.prisma.notification.findMany({
      where: {
        userId: userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return notifications;
  }
}
