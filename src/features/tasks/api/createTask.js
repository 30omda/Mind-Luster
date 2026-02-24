import api from "@/shared/lib/axios";

export async function createTask(task) {
  const response = await api.post("/tasks", task);
  return response.data;
}
