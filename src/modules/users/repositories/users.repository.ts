import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserRole } from 'generated/prisma/enums';
import { User } from 'generated/prisma/client';
import * as bcrypt from 'bcrypt';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
import { CreateUserRequest } from '../dto/create-user-request.dto';
@Injectable()
export class UserRepository {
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

      include: {
        student: true,
      },
    });

    return {
      email: response.email,
      student: response.student,
    };
  }

  async findAll(): Promise<UsersFindResponseDto[]> {
    const response = await this.prisma.user.findMany({
      include: {
        student: true,
      },
    });
    return response;
  }

  async findById(id: string): Promise<UsersFindResponseDto | null> {
    const response = await this.prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        student: true,
      },
    });

    return response;
  }

  async findByEmail(email: string): Promise<UsersFindResponseDto | null> {
    const response = await this.prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        student: true,
      },
    });

    return response;
  }
}
