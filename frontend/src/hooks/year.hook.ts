import { useQuery } from "@tanstack/react-query";
import { findAllYears } from "@/services/year.service";

const yearKeys = {
  year: ["year"] as const,
};

export function useFindYears() {
  return useQuery({
    queryKey: yearKeys.year,
    queryFn: async () => {
      return await findAllYears();
    },
  });
}
