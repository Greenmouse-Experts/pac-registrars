import { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";

// West Africa Time (Nigeria, UTC+1)
// Active from 22nd December 2026 (00:00 WAT) until midnight on the night of 3rd January 2027 (4th January 2027 00:00 WAT).
const POPUP_START = new Date("2026-12-22T00:00:00+01:00").getTime();
const POPUP_END = new Date("2027-01-04T00:00:00+01:00").getTime();
const MAX_TIMEOUT_MS = 2_147_483_647;

function isWithinSchedule(now = Date.now()) {
  return now >= POPUP_START && now < POPUP_END;
}

function OfficeClosurePopup() {
  const [isOpen, setIsOpen] = useState(() => isWithinSchedule());

  useEffect(() => {
    const now = Date.now();
    if (!isWithinSchedule(now)) {
      setIsOpen(false);
      return;
    }

    const remaining = POPUP_END - now;
    if (remaining > 0 && remaining <= MAX_TIMEOUT_MS) {
      const timer = window.setTimeout(() => {
        setIsOpen(false);
      }, remaining);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Office Closure Notification"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative max-h-[90vh] max-w-[92vw]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close notification"
          className="absolute -right-3 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-bluePrimary"
        >
          <MdClose className="h-5 w-5" />
        </button>
        <img
          src="/images/office-closure-2026.jpg"
          alt="PAC Registrars & Investor Services Office Closure Notification: Closed from Thursday, 24th December 2026 to Sunday, 3rd January 2027. Resuming Monday, 4th January 2027."
          className="block max-h-[88vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
        />
      </div>
    </div>
  );
}

export default OfficeClosurePopup;
