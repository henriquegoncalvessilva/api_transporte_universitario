import { Optional } from '@nestjs/common';
import { IsEmail, IsString, IsNotEmpty, MinLength } from 'class-validator';
import { Student } from 'generated/prisma/browser';

export class CreateUserDto {
  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password!: string;

  @Optional()
  student!: Student | null;
}
