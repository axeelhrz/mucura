"use client";

import ErrorDisplay from "@/components/ui/error-display";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col pt-20 px-4 md:px-10 pb-4">
      <ErrorDisplay
        title="Error al cargar los datos de impresión"
        message="Ha ocurrido un error inesperado al cargar la información de impresiones. Por favor, intenta nuevamente."
        onRetry={reset}
      />
    </div>
  );
}
