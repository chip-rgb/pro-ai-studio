import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CAL_URL } from "@/lib/booking";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prefill?: { name?: string; email?: string; notes?: string };
}

const BookingModal = ({ open, onOpenChange, prefill }: BookingModalProps) => {
  useEffect(() => {
    if (open) trackEvent("booking_opened");
  }, [open]);

  const params = new URLSearchParams();
  if (prefill?.name) params.set("name", prefill.name);
  if (prefill?.email) params.set("email", prefill.email);
  if (prefill?.notes) params.set("notes", prefill.notes);
  const src = params.toString() ? `${CAL_URL}?${params.toString()}` : CAL_URL;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[80vh] p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle>Pick a time that works for you</DialogTitle>
        </DialogHeader>
        <iframe
          src={src}
          title="Book a call"
          className="w-full h-full border-0"
          allow="camera; microphone; fullscreen"
        />
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
