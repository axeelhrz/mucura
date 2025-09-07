"use client";

import { useAlertModal } from "@/hooks/use-alert-modal";
import { Button } from "@/components/ui/button";
import Modal from "@/components/ui/modal";

export default function AlertModal() {
  const { isOpen, onClose, title, description, onConfirm } = useAlertModal();

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal
      title={title}
      description={description}
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className="flex flex-row justify-end gap-2 pt-4">
        <Button className="text-xs" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button className="text-xs" variant="destructive" onClick={handleConfirm}>
          Confirmar
        </Button>
      </div>
    </Modal>
  );
}
