import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class UsersFindResponseDto {
  id!: string;
  role!: string;
  email!: string;
  createdAt!: Date;
  updatedAt!: Date;
}
