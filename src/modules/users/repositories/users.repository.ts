import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserRole } from 'generated/prisma/enums';
import { User } from 'generated/prisma/client';
import * as bcrypt from 'bcrypt';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    data: CreateUserDto,
    role: UserRole = 'STUDENT',
  ): Promise<CreateUserResponseDto> {
    const { student, password } = data;
    const passwordHash = bcrypt.hashSync(password, 10);
    const response = await this.prisma.user.create({
      data: {
        email: data.email,
        password: passwordHash,
        role,
        student: student
          ? {
              create: student,
            }
          : undefined,
      },
    });

    return {
      email: response.email,
      student: student,
    };
  }

  async findAll(): Promise<UsersFindResponseDto[]> {
    const response = await this.prisma.user.findMany();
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

  async findByEmail(email: string): Promise<User | null> {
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
