"use client";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "../ui/button";
import { useDeleteExpense } from "@/hooks/expense.hook";
import { useState } from "react";
import { FaRegTrashAlt } from "react-icons/fa";

interface Props {
  id: string;
}
export default function DeleteExpense({ id }: Props) {
  const [open, isOpen] = useState(false);
  const { mutateAsync: deleteData, isPending } = useDeleteExpense(id);

  const handleDelete = async () => {
    await deleteData();
    isOpen(false);
  };
  return (
    <>
      <Drawer open={open} onOpenChange={isOpen}>
        <DrawerTrigger render={<Button variant="destructive" />}>
          <FaRegTrashAlt />
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Are you absolutely sure?</DrawerTitle>
            <DrawerDescription>This action cannot be undone.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <Button onClick={handleDelete}>
              {isPending ? "Loading..." : "Submit"}
            </Button>
            <DrawerClose render={<Button variant="outline" />}>
              Cancel
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}
