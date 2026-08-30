import { UsersFindResponseDto } from "../dto/users-find-response.dto";
import { PrismaService } from "../../../prisma/prisma.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersFindAllRepository {
    constructor(private readonly prisma: PrismaService) {}

    async execute(): Promise<UsersFindResponseDto[]> {
        const response = await this.prisma.user.findMany({
            include: {
                student: true,
            },
        });

        return response;
    }
}