export const STATUSES = ["Planned", "Applied", "Interview", "Offer", "Rejected"];

// "2026-12-20T00:00:00.000Z" -> "20.12.2026"
export function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}.${month}.${date.getFullYear()}`;
}
