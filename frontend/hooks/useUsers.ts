import { userService } from "@/lib/services/userServices";
import { User, UserFormData } from "@/types/usersType";
import { useEffect, useState } from "react";

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getUsers();
      setUsers(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch users";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const createUsers = async (data: UserFormData): Promise<boolean> => {
    try {
      const newUser = await userService.createUser(data);
      setUsers((prev) => [...prev, newUser]);
      return true;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to create users";
      setError(errorMessage);
      return false;
    }
  };

  const updateUser = async (
    id: number,
    data: UserFormData
  ): Promise<boolean> => {
    try {
      const updateUser = await userService.updateUsers(id, data);
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? updateUser : user))
      );
      return true;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update users";
      setError(errorMessage);
      return false;
    }
  };

  const deleteUsers = async (id: number): Promise<boolean> => {
    try {
      await userService.deleteUsers(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      return true;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update users";
      setError(errorMessage);
      return false;
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUsers,
    updateUser,
    deleteUsers,
  };
};
