// src/modules/users/students.controller.ts
import { Controller, Patch, Param, Body } from '@nestjs/common';

import { StudentUpdateStatusUseCase } from '../useCases/student-update-status.useCase';
import { StudentStatus } from 'generated/prisma/client';

@Controller('students')
export class StudentsController {
  constructor(
    private readonly studentUpdateStatus: StudentUpdateStatusUseCase,
  ) {}

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { status: StudentStatus },
  ) {
    await this.studentUpdateStatus.execute({
      studentId: id,
      status: body.status,
    });
    return { message: `Status alterado com sucesso para ${body.status}.` };
  }
}
