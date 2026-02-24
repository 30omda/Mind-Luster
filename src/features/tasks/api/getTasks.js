import api from "@/shared/lib/axios";

const PAGE_SIZE = 5;

/**
 * Fetches tasks from the API with server-side filtering.
 * Search and pagination are handled by the server (Next.js API route).
 */
export async function getTasks({ column, page = 1, search = "" }) {
  const trimmedSearch = (search ?? "").trim();

  const response = await api.get("/tasks", {
    params: {
      column,
      search: trimmedSearch || undefined,
      page,
      limit: PAGE_SIZE,
    },
  });

  const { data, totalCount, nextPage } = response.data;
  return {
    data: Array.isArray(data) ? data : [],
    totalCount: totalCount ?? 0,
    nextPage: nextPage ?? undefined,
  };
}
