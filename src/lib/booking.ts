export const CAL_URL = "https://cal.com/aisolutions-6wtyi7";
export const LEAD_WEBHOOK_URL =
  "https://hook.eu2.make.com/d2817dbpjm6c6mnuj8wfoyay3r0lqvvc";

export const openBooking = (prefill?: {
  name?: string;
  email?: string;
  notes?: string;
}) => {
  const params = new URLSearchParams();
  if (prefill?.name) params.set("name", prefill.name);
  if (prefill?.email) params.set("email", prefill.email);
  if (prefill?.notes) params.set("notes", prefill.notes);
  const url = params.toString() ? `${CAL_URL}?${params.toString()}` : CAL_URL;
  window.open(url, "_blank", "noopener,noreferrer");
};
