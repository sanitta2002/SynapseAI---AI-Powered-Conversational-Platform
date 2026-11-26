import { api } from "../lib/api";

export interface RegisterUserRequest {
  name: string;
  email: string;
  password: string;
}

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export async function registerUser(user: RegisterUserRequest): Promise<RegisteredUser> {
  const { data } = await api.post<ApiResponse<RegisteredUser>>('/users/register', user)

  if (!data.success || !data.data) {
    throw new Error(data.message || 'Unable to create your account.')
  }

  return data.data
}
