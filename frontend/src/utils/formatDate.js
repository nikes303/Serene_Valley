import { format, parseISO } from "date-fns";

// By using "export const", we are creating a named export
export const formatDate = (dateStr, formatStr = "MMM dd, yyyy") => {
  if (!dateStr) return "";
  return format(parseISO(dateStr), formatStr);
};
