import { Request, Response } from "express";
import { IRegisterUserUseCase } from "../../domain/interfaces/usecase/IRegisterUserUseCase";
export class UserController {
  constructor(private readonly __registerUserUseCase: IRegisterUserUseCase) {}
  async register(req: Request, res: Response): Promise<void> {
    try {
      const userData = req.body;
      const user = await this.__registerUserUseCase.execute(userData);
      res.status(201).json({
        success: true,
        message: "User Registered successfully",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }
}
