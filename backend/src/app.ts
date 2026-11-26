import express from "express"
import dotenv from "dotenv"
import "reflect-metadata"
import { ConnectToDatabase } from "./infrastructure/database/mongodb"
import { UserModel } from "./infrastructure/database/models/UserModel"
import { UserRepository } from "./infrastructure/repositories/UserRepository"
import { PasswordService } from "./application/services/PasswordService"
import { RegisterUserUseCase } from "./application/use-cases/user/RegisterUserUseCase"
import { UserController } from "./presentation/controllers/UserController"
import { userRoutes } from "./presentation/routes/userRoutes"

dotenv.config();
const app = express()
const PORT = Number(process.env.PORT) || 5000
app.use(express.json())
app.use("/api/users", userRoutes(new UserController(
  new RegisterUserUseCase(new UserRepository(UserModel), new PasswordService())
)))
app.get("/api/health", (_req, res) => res.json({ success: true, message: "API is running" }))

const startServer = async () => {
  await ConnectToDatabase();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error)
  process.exit(1)
})
