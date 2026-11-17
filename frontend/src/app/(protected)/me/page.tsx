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
import { MdOutlineLogout } from "react-icons/md";
import { Spinner } from "@/components/ui/spinner";
import ResetBalance from "@/components/modals/balance.reset";
import { authClient } from "@/lib/better.auth";

export default function Page() {
  const router = useRouter();
  const { data: user, isLoading } = useGetUser();

  const { mutateAsync: logout, isPending } = useLogout();
  const handleLogout = async () => {
    await Promise.allSettled([authClient.signOut(), logout()]);
    router.push("/auth/login");
  };

  return (
    <div className="p-2 mt-2">
      {isLoading ? (
        <div className="flex items-center justify-center h-screen">
          <Spinner className="size-6" />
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
              <ResetBalance />
            </div>
          </CardContent>
          <CardFooter className="flex gap-2 items-center">
            <Button onClick={() => router.push("/auth/reset-password")}>
              Change Password
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              <MdOutlineLogout />
              {isPending ? "Loading..." : "Logout"}
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
