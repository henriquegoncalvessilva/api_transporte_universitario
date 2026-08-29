import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { UsersFindByEmailUseCase } from './useCases/users-findByEmail.useCase';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateUserUseCase } from './useCases/users-create.useCase';
import { CreateUserResponseDto } from './dto/create-user-response.dto';
import { UsersFindAllUseCase } from './useCases/users-findAll.useCase';
import { UsersFindByIdUseCase } from './useCases/users-findById.useCase';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('users')
export class UsersController {
  constructor(
    private readonly userCreateUseCase: CreateUserUseCase,
    private readonly usersFindAllUseCase: UsersFindAllUseCase,
    private readonly usersFindByIdUseCase: UsersFindByIdUseCase,
    private readonly usersFindByEmailUseCase: UsersFindByEmailUseCase,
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

  @Get()
  findAll() {
    return this.usersFindAllUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersFindByIdUseCase.execute(id);
  }

  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.usersFindByEmailUseCase.execute(email);
  }
}
