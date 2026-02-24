import { COLUMN_LABELS } from "../constants/columns";

export function generateTaskId() {
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function getColumnLabel(column) {
  return COLUMN_LABELS[column] ?? column;
}
