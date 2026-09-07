import { Controller, Get, UseGuards } from '@nestjs/common';
import { UsersFindAllUseCase } from '../useCases/users-findAll.useCase';
import { AuthGuard } from 'src/modules/auth/auth.guard';
import { UserRoles } from 'src/modules/auth/roles/roles';
import { Roles } from 'src/modules/auth/roles/roles.decorator';
import { RolesGuard } from 'src/modules/auth/roles/roles.guard';

@Roles(UserRoles.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@Controller('users/all')
export class UsersFindAllController {
  constructor(private readonly usersFindAllUseCase: UsersFindAllUseCase) {}

  @Get()
  findAll() {
    return this.usersFindAllUseCase.execute();
  }
}
