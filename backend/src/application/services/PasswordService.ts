import { IPasswordService } from "../../domain/interfaces/services/IPasswordService";
import bcrypt from "bcrypt";
export class PasswordService implements IPasswordService {
  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  async comparePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }
}
