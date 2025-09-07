"use client";

import { useEffect, useState } from "react";
import AlertModal from "@/components/modals/alert-modal";

export default function ModalProvider() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      <AlertModal />
    </>
  );
}
