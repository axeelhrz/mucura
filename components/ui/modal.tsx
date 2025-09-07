"use client";

import { X } from "lucide-react";

interface ModalProps {
  title: string;
  description: string;
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

export default function Modal({
  title,
  description,
  isOpen,
  onClose,
  children,
}: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-background border border-border rounded-lg p-6 w-full max-w-md mx-4 shadow-lg">
        <div className="flex flex-col items-center justify-between mb-4">
          <div className="flex items-start justify-between w-full">
            <h2 className="text-lg font-semibold text-foreground">{title}</h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-accent hover:text-accent-foreground rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full">
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}
