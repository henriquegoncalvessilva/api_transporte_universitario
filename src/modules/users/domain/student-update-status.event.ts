// src/modules/users/domain/student.aggregate.ts
import { AggregateRoot } from '@nestjs/cqrs';
import { StudentStatusChangedEvent } from './events/student-status-changed.event';
import { StudentStatus } from 'generated/prisma/client';
import { BadRequestException, NotFoundException } from '@nestjs/common';

export class StudentUpdateStatusEvent extends AggregateRoot {
  private id: string;
  private userId: string;
  private name: string;
  private status: StudentStatus;

  constructor(properties: {
    id: string;
    userId: string;
    name: string;
    status: StudentStatus;
  }) {
    super();
    this.id = properties.id;
    this.userId = properties.userId;
    this.name = properties.name;
    this.status = properties.status;
  }

  public updateStatus(newStatus: StudentStatus): void {
    if (!Object.values(StudentStatus).includes(newStatus)) {
      throw new NotFoundException(
        `Algo deu errado ao tentar atualizar o status do estudante. Tente novamente.`,
      );
    }

    if (this.status === newStatus) return;

    const oldStatus = this.status;
    this.status = newStatus;

    this.apply(
      new StudentStatusChangedEvent(
        this.userId,
        this.name,
        oldStatus,
        newStatus,
      ),
    );
  }

  public getStatus() {
    return this.status;
  }
}
