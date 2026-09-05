import { IEvent } from '@nestjs/cqrs';
import { StudentStatus } from 'generated/prisma/client';

export class StudentStatusChangedEvent implements IEvent {
  constructor(
    public readonly userId: string,
    public readonly studentName: string,
    public readonly oldStatus: StudentStatus,
    public readonly newStatus: StudentStatus,
  ) {}
}
