import { create } from "zustand";

interface UseAlertModalInterface {
  isOpen: boolean;
  title: string;
  description: string;
  onOpen: (title: string, description: string) => void;
  onClose: () => void;
  onConfirm: () => void;
  setOnConfirm: (callback: () => void) => void;
}

export const useAlertModal = create<UseAlertModalInterface>((set) => ({
  isOpen: false,
  title: "",
  description: "",
  onOpen: (title: string, description: string) => set({ isOpen: true, title, description }),
  onClose: () => set({ isOpen: false, title: "", description: "" }),
  onConfirm: () => {},
  setOnConfirm: (callback: () => void) => set({ onConfirm: callback }),
}));
