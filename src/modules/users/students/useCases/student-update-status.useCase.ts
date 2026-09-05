// src/modules/users/use-cases/student-update-status.useCase.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { EventPublisher } from '@nestjs/cqrs';
import { PrismaService } from 'src/prisma/prisma.service';
import { StudentUpdateStatusEvent } from '../../domain/student-update-status.event';
import { StudentStatus } from 'generated/prisma/client';

interface StudentUpdateStatusInput {
  studentId: string;
  status: StudentStatus;
}

@Injectable()
export class StudentUpdateStatusUseCase {
  constructor(
    private readonly prisma: PrismaService,
    private readonly publisher: EventPublisher,
  ) {}

  async execute({
    studentId,
    status,
  }: StudentUpdateStatusInput): Promise<void> {
    const rawStudent = await this.prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!rawStudent) {
      throw new NotFoundException(
        'Algo deu errado ao tentar atualizar o status do estudante. Tente novamente.',
      );
    }

    const student = this.publisher.mergeObjectContext(
      new StudentUpdateStatusEvent({
        id: rawStudent.id,
        userId: rawStudent.userId,
        name: rawStudent.name,
        status: rawStudent.status,
      }),
    );

    student.updateStatus(status);

    await this.prisma.student.update({
      where: { id: studentId },
      data: { status: student.getStatus() },
    });

    student.commit();
  }
}
