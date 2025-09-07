import ImpresionesCotizador from "@/components/impresiones/impresiones-cotizador";
import { getAllImpresionesDataRobust } from "@/lib/impresiones";
import ErrorDisplay from "@/components/ui/error-display";

export default async function ImpresionesPage() {
  try {
    // Obtener todos los datos de impresiones desde la base de datos usando la función robusta
    const impresionesData = await getAllImpresionesDataRobust();

    // Verificar si hay al menos algunos datos críticos
    const hasCriticalData = impresionesData.tiposPapel.length > 0 || 
                           impresionesData.tiposColor.length > 0 || 
                           impresionesData.tiposImpresion.length > 0;

    if (!hasCriticalData) {
      throw new Error("No se pudieron cargar los datos críticos de impresión");
    }

    return (
      <div className="flex flex-col p-4 md:px-10">
        <ImpresionesCotizador 
          tiposPapel={impresionesData.tiposPapel}
          tiposColor={impresionesData.tiposColor}
          tiposImpresion={impresionesData.tiposImpresion}
          rangosPrecio={impresionesData.rangosPrecio}
        />
      </div>
    );
  } catch (error) {
    console.error("Error cargando datos de impresión:", error);
    
    return (
      <div className="flex flex-col pt-20 px-4 md:px-10 pb-4">
        <ErrorDisplay 
          title="Error al cargar los datos de impresión"
          message="No se pudieron cargar los datos necesarios para el cotizador de impresiones. Por favor, verifica tu conexión e intenta nuevamente."
        />
      </div>
    );
  }
}