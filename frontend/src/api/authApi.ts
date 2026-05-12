import axiosInstance from "./axiosInstance";

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthResponse {
  token: string;
  user: User;
}

export const loginRequest = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/login",
    payload
  );

  return response.data;
};

export const registerRequest = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/register",
    payload
  );

  return response.data;
};

export const getProfileRequest = async (): Promise<User> => {
  const response = await axiosInstance.get<User>(
    "/auth/profile"
  );

  return response.data;
};