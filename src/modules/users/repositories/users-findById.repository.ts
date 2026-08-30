import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { removePassword } from 'src/utils/remove-password-response';
import { UsersFindResponseDto } from '../dto/users-find-response.dto';
@Injectable()
export class findByIdUsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<UsersFindResponseDto | null> {
    const response = await this.prisma.user.findUnique({
      where: {
        id,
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