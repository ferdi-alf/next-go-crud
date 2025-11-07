"use client";

import { Button } from "@/components/ui/button";
import UserTable from "./_components/UsersTable";
import { useUsers } from "@/hooks/useUsers";
import { useState } from "react";
import { User, UserFormData } from "@/types/usersType";
import { UserFormDialog } from "./_components/UserFormDialog";

export default function Users() {
  const { users, loading, createUsers, updateUser, deleteUsers } = useUsers();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [dialogMode, setDialogMode] = useState<"create" | "update">("create");

  const handleOpenCreateDialog = () => {
    setSelectedUser(null);
    setDialogMode("create");
    setDialogOpen(true);
  };

  const handleOpenEditDialog = (user: User) => {
    setSelectedUser(user);
    setDialogMode("update");
    setDialogOpen(true);
  };

  const handleSubmit = async (data: UserFormData): Promise<boolean> => {
    if (dialogMode === "create") {
      return await createUsers(data);
    } else {
      return await updateUser(selectedUser!.id!, data);
    }
  };
  const handleDelete = async (id: number) => {
    await deleteUsers(id);
  };
  return (
    <div className="flex justify-center p-3">
      <div className="max-w-7xl  w-full flex flex-col justify-center items-center">
        <h1 className="font-bold">
          Website FullStack NextJs - ReactTs & Golang
        </h1>
        <div className="flex w-full justify-end items-center">
          <Button onClick={handleOpenCreateDialog}>Tambah User</Button>
        </div>
        <UserTable
          users={users}
          loading={loading}
          onEdit={handleOpenEditDialog}
          onDelete={handleDelete}
        />
        <UserFormDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          onSubmit={handleSubmit}
          user={selectedUser}
          mode={dialogMode}
        />
      </div>
    </div>
  );
}
