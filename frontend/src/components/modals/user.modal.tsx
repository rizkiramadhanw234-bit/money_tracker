"use client";

import { UserType } from "@/types/user.type";

interface UserProps {
  user: UserType | null;
}
export default function UserModal({ user }: UserProps) {
  return (
    <div>
      <div>{user?.email}</div>
    </div>
  );
}
