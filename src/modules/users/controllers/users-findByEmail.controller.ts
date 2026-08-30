import { Controller, Get, Param } from "@nestjs/common";
import { UsersFindByEmailUseCase } from "../useCases/users-findByEmail.useCase";

@Controller("users/email") export class UsersFindByEmailController {
    constructor(
      private readonly usersFindByEmailUseCase: UsersFindByEmailUseCase,
    ) {}

    @Get(":email")
    findByEmail(@Param("email") email: string) {
      return this.usersFindByEmailUseCase.execute(email);
    }
}