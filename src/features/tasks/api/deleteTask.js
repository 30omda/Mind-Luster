import api from "@/shared/lib/axios";

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}
