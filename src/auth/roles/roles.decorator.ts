import { SetMetadata } from '@nestjs/common';
import { UserRoles } from './roles.js';

export const Roles = (...args: UserRoles[]) => SetMetadata('roles', args);
