import { User, UserFormData } from "@/types/usersType";
import axiosInstance from "../axios";

export const userService = {
  async getUsers(): Promise<User[]> {
    const response = await axiosInstance.get<User[]>("/api/go/users");
    return response.data;
  },

  async getUserById(id: number): Promise<User> {
    const response = await axiosInstance.get<User>(`/api/go/users/${id}`);
    return response.data;
  },

  async createUser(data: UserFormData): Promise<User> {
    const response = await axiosInstance.post<User>("/api/go/users", data);
    return response.data;
  },

  async updateUsers(id: number, data: UserFormData): Promise<User> {
    const response = await axiosInstance.put<User>(`/api/go/users/${id}`, data);
    return response.data;
  },

  async deleteUsers(id: number): Promise<void> {
    await axiosInstance.delete(`/api/go/users/${id}`);
  },
};
