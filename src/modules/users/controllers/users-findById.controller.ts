import { Controller, Get, Param } from "@nestjs/common";
import { UsersFindByIdUseCase } from "../useCases/users-findById.useCase";
import { UsersFindResponseDto } from "../dto/users-find-response.dto";

@Controller("users/id") export class UsersFindByIdController {
    constructor(
      private readonly usersFindByIdUseCase: UsersFindByIdUseCase,
    ) {}

   
    @Get(":id")
    findById(@Param("id") id: string): Promise<UsersFindResponseDto> {
      return this.usersFindByIdUseCase.execute(id);
    }
}