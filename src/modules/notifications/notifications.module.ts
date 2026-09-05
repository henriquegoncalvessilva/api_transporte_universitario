// src/modules/notifications/notifications.module.ts
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { StudentStatusChangedHandler } from './domain/handlers/student-status-changed.handler';
import { NotificationsFindAllUseCase } from './useCases/notifications-findAll.useCase';
import { NotificationsController } from './controllers/notifications-findAll.controller';
import { NotificationsFindAllRepository } from './repositories/notifications-findAll.repository';
import { NotificationsReadUseCase } from './useCases/notifications-read.useCase';
import { NotificationsReadRepository } from './repositories/notifications-read.repository';
import { NotificationsReadController } from './controllers/notifications-read.controller';

@Module({
  controllers: [NotificationsController, NotificationsReadController],
  imports: [CqrsModule],
  providers: [
    StudentStatusChangedHandler,
    NotificationsFindAllUseCase,
    NotificationsFindAllRepository,
    NotificationsReadUseCase,
    NotificationsReadRepository,
  ],
})
export class NotificationsModule {}
