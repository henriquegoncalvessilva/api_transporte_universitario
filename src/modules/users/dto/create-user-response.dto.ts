import { Student } from 'generated/prisma/browser';

export class CreateUserResponseDto {
  email!: string;
  student!: Student | null;
}
