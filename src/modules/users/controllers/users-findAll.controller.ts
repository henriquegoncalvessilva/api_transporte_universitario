import { Controller, Get } from "@nestjs/common";
import { UsersFindAllUseCase } from "../useCases/users-findAll.useCase";

@Controller("users/all") export class UsersFindAllController {
    constructor(
      private readonly usersFindAllUseCase: UsersFindAllUseCase,
    ) {}

    @Get()
    findAll() {
      return this.usersFindAllUseCase.execute();
    }
}