import api from "@/shared/lib/axios";

export async function updateTask(task) {
  const { id, ...payload } = task;
  const response = await api.patch(`/tasks/${id}`, payload);
  return response.data;
}
