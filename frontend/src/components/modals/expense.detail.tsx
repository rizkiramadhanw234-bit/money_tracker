"use client";

import { ExpenseType } from "@/types/expense.type";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import ExpenseModal from "./expense.modal";
import { FaEye } from "react-icons/fa";
import { Button } from "../ui/button";
import DeleteExpense from "@/components/modals/expense.delete";

interface ExpenseProps {
  data: ExpenseType | null;
}
export default function ExpenseDetail({ data }: ExpenseProps) {
  return (
    <div>
      <Dialog>
        <DialogTrigger>
          <FaEye />
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Expenditure {data?.expenseName}</DialogTitle>
            <div className="space-y-2">
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Date</span>
                <span>
                  {data?.date ? new Date(data.date).toDateString() : "-"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Expense Name</span>
                <span>{data?.expenseName ?? "-"}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Description</span>
                <span>{data?.description ?? "-"}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Amount</span>
                <span>
                  Rp {Number(data?.amount ?? 0).toLocaleString("id-ID")}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Month</span>
                <span className="capitalize">{data?.month?.month ?? "-"}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">Year</span>
                <span>{data?.year?.year ?? "-"}</span>
              </div>
            </div>
          </DialogHeader>

          <div className="flex gap-2 items-center">
            <ExpenseModal data={data} />
            <DeleteExpense id={data?.id ?? ""} />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
