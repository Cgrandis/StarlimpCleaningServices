"use client";

import { useState } from "react";
import QuoteModal from "@/app/components/QuoteModal";

interface QuoteButtonProps {
  children: React.ReactNode;
  className?: string;
}

// Reusable button that opens the WhatsApp / phone quote modal.
export default function QuoteButton({ children, className }: QuoteButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-haspopup="dialog"
        className={className}
      >
        {children}
      </button>
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
