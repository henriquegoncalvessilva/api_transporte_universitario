import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRole } from 'generated/prisma/enums';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserRequest } from '../dto/create-user-request.dto';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
@Injectable()
export class CreateUsersRepositoy {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    data: CreateUserRequest,
    role: UserRole = 'STUDENT',
  ): Promise<CreateUserResponseDto> {
    const passwordHash = bcrypt.hashSync(data.password, 10);

    const response = await this.prisma.user.create({
      data: {
        email: data.email,
        password: passwordHash,
        role,
        student: {
          create: data.student,
        },
      },
    });

    const { password, ...user } = response;

    return user;
  }
}