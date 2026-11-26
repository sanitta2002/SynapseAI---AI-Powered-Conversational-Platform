import { Request, Response } from "express";
import { IRegisterUserUseCase } from "../../domain/interfaces/usecase/IRegisterUserUseCase";
import { ILoginUserUseCase } from "../../domain/interfaces/usecase/ILoginUserUseCase";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../container/tokens";
@injectable()
export class UserController {
  constructor(
    @inject(TOKENS.IRegisterUserUseCase)
    private readonly _registerUserUseCase: IRegisterUserUseCase,

    @inject(TOKENS.ILoginUserUseCase)
    private readonly _loginUserUseCase: ILoginUserUseCase,
  ) {}
  async register(req: Request, res: Response): Promise<void> {
    try {
      const userData = req.body;
      const user = await this._registerUserUseCase.execute(userData);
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
  async Login(req: Request, res: Response): Promise<void> {
    try {
      const loginData = req.body;
      const user = this._loginUserUseCase.execute(loginData);
      res.status(201).json({
        success: true,
        message: "User login successfully",
        data: {
          id: (await user).id,
          name: (await user).name,
          email: (await user).email,
        },
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message:
          error instanceof Error ? error.message : "Invalid email or password",
      });
    }
  }
}
