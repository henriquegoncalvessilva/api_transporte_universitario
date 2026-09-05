// src/modules/notifications/domain/handlers/student-status-changed.handler.ts
import { Logger } from '@nestjs/common';
import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { PrismaService } from '../../../../prisma/prisma.service';
import { StudentStatusChangedEvent } from '../../../users/domain/events/student-status-changed.event';

@EventsHandler(StudentStatusChangedEvent)
export class StudentStatusChangedHandler implements IEventHandler<StudentStatusChangedEvent> {
  private readonly logger = new Logger('NotificationCenter');

  constructor(private readonly prisma: PrismaService) {}

  async handle(event: StudentStatusChangedEvent) {
    const title = 'Alteração cadastral';
    const content = `Olá ${event.studentName}, a análise de seus documentos mudou para: ${event.newStatus}.`;

    try {
      // 1. Salva a notificação no PostgreSQL usando o modelo do seu Prisma Schema
      await this.prisma.notification.create({
        data: {
          userId: event.userId,
          title,
          content,
          type: 'STUDENT_STATUS_UPDATE',
        },
      });
    } catch (error) {
      // Faz o "type cast" ou validação para garantir que o erro possui a propriedade stack
      const errorMessage = error instanceof Error ? error.stack : String(error);
      this.logger.error(
        'Erro ao salvar a notificação no banco de dados',
        errorMessage,
      );
    }
  }
}
