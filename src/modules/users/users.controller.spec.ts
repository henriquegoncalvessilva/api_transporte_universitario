import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './controllers/users-creater.controller';
import { CreateUserUseCase } from './useCases/users-create.useCase';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [CreateUserUseCase],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
