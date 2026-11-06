"use client";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PaginationPage from "@/components/pagination";
import { useState, useRef } from "react";
import { useFindAllExpenses } from "@/hooks/expense.hook";
import { useExpenseStore } from "@/stores/expense.store";
import { useGetUser } from "@/hooks/user.hook";
import ExpenseDetail from "@/components/modals/expense.detail";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useFindMonths } from "@/hooks/month.hook";
import { useFindYears } from "@/hooks/year.hook";
import ExpenseModal from "@/components/modals/expense.modal";
import { BsDatabaseExclamation } from "react-icons/bs";
import { IoWalletSharp } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { useExportPdf } from "@/hooks/expense.hook";
import { Spinner } from "@/components/ui/spinner";
import { CiSearch } from "react-icons/ci";

export default function Page() {
  const { data: user } = useGetUser();
  const {
    expenseName,
    year,
    month,
    page,
    setExpenseName,
    setMonth,
    setPage,
    setYear,
  } = useExpenseStore();

  const limit = 10;
  const offset = (page - 1) * limit;

  const [search, setSearch] = useState(expenseName ?? "");
  const debouncedSearch = useRef<ReturnType<typeof setTimeout>>(null);

  const { data: expenses, isLoading } = useFindAllExpenses(
    limit,
    offset,
    expenseName,
    month,
    year,
  );
  const dataExpenses = expenses?.data ?? [];
  const totalAmount = expenses?.totalAmount ?? 0;
  const totalData = expenses?.meta.total ?? 0;
  const totalPages = Math.ceil(totalData / limit);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    if (debouncedSearch.current) {
      clearTimeout(debouncedSearch.current);
    }

    debouncedSearch.current = setTimeout(() => {
      setExpenseName(e.target.value);
      setPage(1);
    }, 500);
  };

  const { data: months } = useFindMonths();
  const { data: years } = useFindYears();

  const handleSelectMonth = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setMonth(e.target.value);
    setPage(1);
  };

  const handleSelectYear = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setYear(Number(e.target.value));
    setPage(1);
  };

  const { mutateAsync: exportToPdf, isPending: isExporting } = useExportPdf();

  const handleExport = async () => {
    try {
      const blob = await exportToPdf({ month, year });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `expenses-${month || "all"}-${year || "all"}.pdf`;
      link.click();

      URL.revokeObjectURL(url);
    } catch {
      alert("Could not export the PDF.");
    }
  };

  return (
    <div className="p-2 mt-2">
      <div className="pb-2 flex items-center gap-2">
        <div className="p-2 w-10 h-10 flex items-center bg-gray-500 rounded-md">
          <IoWalletSharp className="text-4xl text-white" />
        </div>
        <div>
          <h1>Welcome in, {user?.name ?? "..."}!</h1>
          <p className="text-sm text-gray-500">Here's your expense review.</p>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 bg-gray-300 rounded-md mb-4 mt-2">
        <div>
          <p>Balance</p>
          <p className="font-bold text-xl">
            Rp: {user?.balance.toLocaleString("id-ID") ?? "..."}
          </p>
        </div>

        <ExpenseModal data={null} />
      </div>

      {/* search */}
      <div className="flex items-center gap-4 pb-2">
        <div className="relative w-40">
          <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <Input
            className="pl-9"
            onChange={handleSearch}
            value={search}
            placeholder="Search..."
          />
        </div>

        <div>
          <NativeSelect onChange={handleSelectMonth}>
            <NativeSelectOption value="">Month</NativeSelectOption>
            {months?.map((data) => (
              <NativeSelectOption key={data.id} value={data.month}>
                {data.month.slice(0, 1).toUpperCase() + data.month.slice(1)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div>
          <NativeSelect onChange={handleSelectYear}>
            <NativeSelectOption value="">Year</NativeSelectOption>
            {years?.map((data) => (
              <NativeSelectOption key={data.id} value={data.year}>
                {data.year}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center pt-4">
          <Spinner className="size-6" />
        </div>
      ) : (
        <>
          {dataExpenses.length === 0 ? (
            <div>
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <BsDatabaseExclamation />
                  </EmptyMedia>
                  <EmptyTitle>No data</EmptyTitle>
                  <EmptyDescription>
                    No Expenditures yet for you, {user?.name}!
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <ExpenseModal data={null} />
                </EmptyContent>
              </Empty>
            </div>
          ) : (
            <>
              <div className="pb-2">
                <Button variant={"outline"} onClick={handleExport}>
                  {isExporting ? "Loading..." : "Export PDF"}
                </Button>
              </div>
              <Table>
                <TableCaption>A list of Your Expenditures.</TableCaption>
                <TableHeader>
                  <TableRow className="bg-gray-300">
                    <TableHead className="w-10">No.</TableHead>
                    <TableHead className="w-10">Date</TableHead>
                    <TableHead className="w-15">Expenditure</TableHead>
                    <TableHead className="text-right w-15">Amount</TableHead>
                    <TableHead className="text-right w-10">Detail</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {dataExpenses.map((data, i) => (
                    <TableRow key={data.id}>
                      <TableCell className="font-medium">
                        {offset + i + 1}
                      </TableCell>
                      <TableCell>
                        {new Date(data.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="w-15">{data.expenseName}</TableCell>
                      <TableCell className="text-right w-15">
                        Rp: {data.amount.toLocaleString("id-ID")}
                      </TableCell>
                      <TableCell className="text-right w-10">
                        <ExpenseDetail data={data} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

                <TableFooter className="bg-gray-300">
                  <TableRow>
                    <TableCell colSpan={4}>Total</TableCell>
                    <TableCell className="text-right font-bold">
                      Rp: {totalAmount.toLocaleString("id-ID")}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>

              <div className="pt-2 pb-17">
                <PaginationPage
                  page={page}
                  setPage={setPage}
                  totalPages={totalPages}
                />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
