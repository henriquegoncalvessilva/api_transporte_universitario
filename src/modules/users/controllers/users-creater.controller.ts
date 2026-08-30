import {
  Body,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
import { CreateUserDto } from '../dto/create-user.dto';
import { CreateUserUseCase } from '../useCases/users-create.useCase';

@Controller('users')
export class UsersCreaterController {
  constructor(
    private readonly userCreateUseCase: CreateUserUseCase,
  ) {}

  @Post()
  @UseInterceptors(FileInterceptor('profilePicture'))
  create(
    @Body() body: CreateUserDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<CreateUserResponseDto> {
    const data = {
      email: body.email,
      password: body.password,
      student: {
        name: body.name,
        institution: body.institution,
        course: body.course,
        educationLevel: body.educationLevel,
        phoneNumber: body.phoneNumber,
        cpf: body.cpf,
        rg: body.rg,
        address: body.address,
        enrollmentProof: body.enrollmentProof,
        profilePicture: file?.buffer.toString('base64'),
      },
    };

    return this.userCreateUseCase.execute(data);
  }
}
