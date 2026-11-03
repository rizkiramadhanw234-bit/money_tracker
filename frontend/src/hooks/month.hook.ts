import { findAllMonths } from "@/services/month.service";
import { useQuery } from "@tanstack/react-query";

const monthKeys = {
  month: ["month"] as const,
};

export function useFindMonths() {
  return useQuery({
    queryKey: monthKeys.month,
    queryFn: async () => {
      return await findAllMonths();
    },
  });
}
