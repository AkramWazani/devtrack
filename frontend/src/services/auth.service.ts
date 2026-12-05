import api from "./api";

import type {
    LoginData,
    RegisterData,
    AuthResponse,
    User
} from "../types/auth.types";

export const registerUser = async (data: RegisterData) => {
    const response = await api.post("/auth/register", data);

    return response.data;
};

export const loginUser = async (data: LoginData) => {
    const response = await api.post<AuthResponse>(
        "/auth/login",
        data
    );

    return response.data;
};

export const getCurrentUser = async (token: string) => {
    const response = await api.get<{
        success: boolean;
        user: User;
    }>("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};