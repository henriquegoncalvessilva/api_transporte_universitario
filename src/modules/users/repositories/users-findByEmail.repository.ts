import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { removePassword } from 'src/utils/remove-password-response';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
@Injectable()
export class FindByEmailUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<UsersFindResponseDto | null> {
    const response = await this.prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        student: true,
      },
    });
    if (!response) {
      return null;
    }
    return removePassword(response);
  }
}
