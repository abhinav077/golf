import { format } from "date-fns";

export function formatDate(date: Date | string, pattern = "PPP") {
  return format(typeof date === "string" ? new Date(date) : date, pattern);
}
