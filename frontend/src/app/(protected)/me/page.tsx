"use client";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { useGetUser } from "@/hooks/user.hook";
import UserEdit from "@/components/modals/user.edit";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/auth.hooks";
import { useRouter } from "next/navigation";
import BalanceModal from "@/components/modals/balance.modal";

export default function Page() {
  const router = useRouter();
  const { data: user, isLoading } = useGetUser();

  const { mutateAsync: logout, isPending } = useLogout();
  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  return (
    <div className="p-4 mt-2">
      {isLoading ? (
        <div className="flex items-center justify-center h-screen">
          <p>Loading...</p>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
              <AvatarBadge className="bg-green-600 dark:bg-green-800" />
            </Avatar>
            <CardTitle>{user?.name ?? "-"}</CardTitle>
            <CardDescription>{user?.email ?? "-"}</CardDescription>
            <CardAction>
              <UserEdit name={user?.name ?? "-"} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <p>Balance:</p>
            <div className="flex items-center gap-2">
              <p>Rp: {user?.balance.toLocaleString("id-ID") ?? 0}</p>
              <BalanceModal balance={user?.balance ?? 0} />
            </div>
          </CardContent>
          <CardFooter className="flex gap-2 items-center">
            <Button>Change Password</Button>
            <Button variant="destructive" onClick={handleLogout}>
              {isPending ? "Loading..." : "Logout"}
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
