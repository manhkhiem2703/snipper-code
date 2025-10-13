// src/hooks/useSnippets.ts
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { snippetService } from "@/services/snippetService";
import { PaginatedSnippets } from "@/types/snippet";

export function useSnippets(page: number = 1, language?: string, tag?: string) {
  const options: UseQueryOptions<PaginatedSnippets, Error> = {
    queryKey: ["snippets", page, language, tag],
    queryFn: () => snippetService.getAll({ page, language, tag }),
    staleTime: 1000 * 60, // cache 1 phút
  };

  return useQuery(options);
}
