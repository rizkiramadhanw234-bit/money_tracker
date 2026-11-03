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
import { Button } from "@/components/ui/button";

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

  return (
    <div className="p-4 mt-2">
      <div className="pb-2 flex flex-col">
        <h1>Welcome in, {user?.name}!</h1>
        <p className="text-sm text-gray-500">Here's your expense review.</p>
      </div>

      <div className="flex items-center justify-between pb-4">
        <p>Balance: Rp: {user?.balance.toLocaleString("id-ID")}</p>

        <ExpenseModal data={null} />
      </div>

      {/* search */}
      <div className="flex items-center gap-4 pb-2">
        <div>
          <Input
            className="w-40"
            onChange={handleSearch}
            value={search}
            placeholder="search..."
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
        <div className="flex items-center justify-center">
          <p>Loading...</p>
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
              <Table>
                <TableCaption>A list of Your Expenditures.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">No.</TableHead>
                    <TableHead className="w-10">Date</TableHead>
                    <TableHead>Expenditure</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Detail</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {dataExpenses.map((data, i) => (
                    <TableRow key={data.id}>
                      <TableCell className="font-medium">{i + 1}</TableCell>
                      <TableCell>
                        {new Date(data.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{data.expenseName}</TableCell>
                      <TableCell className="text-right">
                        Rp: {data.amount.toLocaleString("id-ID")}
                      </TableCell>
                      <TableCell className="text-right">
                        <ExpenseDetail data={data} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={4}>Total</TableCell>
                    <TableCell className="text-right">
                      Rp: {totalAmount.toLocaleString("id-ID")}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>

              <div className="pt-2">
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
