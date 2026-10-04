import { useQuery } from "@tanstack/react-query";
import { getVaccines } from "../api/get-vaccines";

export const useVaccines = (species: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: ["vaccines", species],
    queryFn: () => getVaccines(species!),
    enabled: enabled && (species === "Dog" || species === "Cat"),
  });
