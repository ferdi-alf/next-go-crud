"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, UserFormData } from "@/types/usersType";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface UserFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: UserFormData) => Promise<boolean>;
  user?: User | null;
  mode: "create" | "update";
}

export const UserFormDialog = ({
  open,
  onOpenChange,
  onSubmit,
  user,
  mode,
}: UserFormDialogProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserFormData>({
    defaultValues: {
      name: "",
      email: "",
    },
  });

  useEffect(() => {
    if (open && user && mode === "update") {
      reset({
        name: user.name,
        email: user.email,
      });
    } else if (open && mode === "create") {
      reset({
        name: "",
        email: "",
      });
    }
  }, [open, user, mode, reset]);

  const handleFormSubmit = async (data: UserFormData) => {
    const success = await onSubmit(data);
    if (success) {
      reset();
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Tambah User" : "Update User"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Tambahkan user baru ke dalam sistem"
              : "Update informasi user"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nama</Label>
              <Input
                id="name"
                placeholder="Masukkan nama"
                {...register("name", {
                  required: "Nama wajib diisi",
                  minLength: {
                    value: 3,
                    message: "Nama minimal 3 karakter",
                  },
                })}
              />
              {errors.name && (
                <span className="text-sm text-red-500">
                  {errors.name.message}
                </span>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Masukkan email"
                {...register("email", {
                  required: "Email wajib diisi",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Format email tidak valid",
                  },
                })}
              />
              {errors.email && (
                <span className="text-sm text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Loading..."
                : mode === "create"
                ? "Tambah"
                : "Update"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
