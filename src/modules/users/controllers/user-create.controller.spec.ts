import { Test, TestingModule } from '@nestjs/testing';
import { UsersCreaterController } from './users-creater.controller';
import { CreateUserUseCase } from '../useCases/users-create.useCase';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
import { CreateUserDto } from '../dto/create-user.dto';

jest.mock('../useCases/users-create.useCase', () => ({
  CreateUserUseCase: jest.fn(),
}));

describe('UsersCreaterController', () => {
  let controller: UsersCreaterController;

  const userCreateUseCaseMock = {
    execute: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersCreaterController],
      providers: [
        {
          provide: CreateUserUseCase,
          useValue: userCreateUseCaseMock,
        },
      ],
    }).compile();

    controller = module.get<UsersCreaterController>(
      UsersCreaterController,
    );

    jest.clearAllMocks();
  });

  it('should create a user with profile picture', async () => {
    const body = {
      email: 'henrique@email.com',
      password: '123456',
      name: 'Henrique',
      institution: 'UNICAP',
      course: 'Digital Games',
      educationLevel: 'GRADUATION',
      phoneNumber: '81999999999',
      cpf: '12345678900',
      rg: '1234567',
      address: 'Recife',
      enrollmentProof: 'proof.pdf',
    } as CreateUserDto;
  
    const file = {
      buffer: Buffer.from('fake-image'),
    } as Express.Multer.File;
  
    const expectedResponse = {
      id: 'user-123',
      email: body.email,
    } as CreateUserResponseDto;
  
    userCreateUseCaseMock.execute.mockResolvedValue(expectedResponse);
  
    const result = await controller.create(body, file);
  
    expect(result).toEqual(expectedResponse);
  
    expect(userCreateUseCaseMock.execute).toHaveBeenCalledWith({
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
        profilePicture: file.buffer.toString('base64'),
      },
    });
  });
});