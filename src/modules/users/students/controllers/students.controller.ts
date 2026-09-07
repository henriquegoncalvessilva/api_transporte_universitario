// src/modules/users/students.controller.ts
import { Controller, Patch, Param, Body, UseGuards } from '@nestjs/common';

import { StudentUpdateStatusUseCase } from '../useCases/student-update-status.useCase';
import { StudentStatus } from 'generated/prisma/client';
import { AuthGuard } from 'src/modules/auth/auth.guard';
import { UserRoles } from 'src/modules/auth/roles/roles';
import { RolesGuard } from 'src/modules/auth/roles/roles.guard';
import { Roles } from 'src/modules/auth/roles/roles.decorator';

@Roles(UserRoles.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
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
    return {
      message: `Status alterado com sucesso para ${body.status}.`,
    };
  }
}
