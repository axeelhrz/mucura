import prisma from "@/lib/prisma";

// Tipos para las impresiones
export interface TipoPapel {
  id: string;
  papel: string | null;
  created_at: Date;
}

export interface TipoColor {
  id: string;
  color: string | null;
  precio: number | null;
  created_at: Date;
}

export interface TipoImpresion {
  id: string;
  tipo: string | null;
  created_at: Date;
}

export interface RangoPrecio {
  id: string;
  desde: bigint | null;
  hasta: bigint | null;
  precio: number | null;
  impresion_papel_id: string | null;
  impresion_color_id: string | null;
  impresion_tipo_id: string | null;
  created_at: Date;
}

// Función para obtener todos los tipos de papel
export async function getTiposPapel(): Promise<TipoPapel[]> {
  try {
    const tiposPapel = await prisma.impresion_papel.findMany({
      orderBy: {
        created_at: 'asc'
      }
    });
    return tiposPapel;
  } catch (error) {
    console.error("Error obteniendo tipos de papel:", error);
    throw new Error("No se pudieron cargar los tipos de papel");
  }
}

// Función para obtener todos los tipos de color
export async function getTiposColor(): Promise<TipoColor[]> {
  try {
    const tiposColor = await prisma.impresion_color.findMany({
      orderBy: {
        created_at: 'asc'
      }
    });
    return tiposColor;
  } catch (error) {
    console.error("Error obteniendo tipos de color:", error);
    throw new Error("No se pudieron cargar los tipos de color");
  }
}

// Función para obtener todos los tipos de impresión
export async function getTiposImpresion(): Promise<TipoImpresion[]> {
  try {
    const tiposImpresion = await prisma.impresion_tipo.findMany({
      orderBy: {
        created_at: 'asc'
      }
    });
    return tiposImpresion;
  } catch (error) {
    console.error("Error obteniendo tipos de impresión:", error);
    throw new Error("No se pudieron cargar los tipos de impresión");
  }
}

// Función para obtener todos los rangos de precio
export async function getRangosPrecio(): Promise<RangoPrecio[]> {
  try {
    const rangosPrecio = await prisma.precio_rango.findMany({
      orderBy: {
        created_at: 'asc'
      }
    });
    return rangosPrecio;
  } catch (error) {
    console.error("Error obteniendo rangos de precio:", error);
    throw new Error("No se pudieron cargar los rangos de precio");
  }
}

// Función para obtener todos los datos de impresiones con manejo mejorado de errores
export async function getAllImpresionesData() {
  try {
    // Ejecutar las consultas de forma secuencial para evitar conflictos de prepared statements
    const tiposPapel = await getTiposPapel();
    const tiposColor = await getTiposColor();
    const tiposImpresion = await getTiposImpresion();
    const rangosPrecio = await getRangosPrecio();

    // Verificar que al menos algunos datos se cargaron correctamente
    if (!tiposPapel || !tiposColor || !tiposImpresion || !rangosPrecio) {
      throw new Error("Algunos datos de impresión no se pudieron cargar");
    }

    return {
      tiposPapel,
      tiposColor,
      tiposImpresion,
      rangosPrecio
    };
  } catch (error) {
    console.error("Error obteniendo datos de impresiones:", error);
    // Re-lanzar el error para que sea manejado en el componente
    throw new Error(`Error al cargar los datos de impresión: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }
}

// Función alternativa que ejecuta las consultas de forma más robusta
export async function getAllImpresionesDataRobust() {
  const results = {
    tiposPapel: [] as TipoPapel[],
    tiposColor: [] as TipoColor[],
    tiposImpresion: [] as TipoImpresion[],
    rangosPrecio: [] as RangoPrecio[]
  };

  const errors: string[] = [];

  // Intentar cargar cada tipo de dato individualmente
  try {
    results.tiposPapel = await getTiposPapel();
  } catch (error) {
    errors.push(`Tipos de papel: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }

  try {
    results.tiposColor = await getTiposColor();
  } catch (error) {
    errors.push(`Tipos de color: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }

  try {
    results.tiposImpresion = await getTiposImpresion();
  } catch (error) {
    errors.push(`Tipos de impresión: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }

  try {
    results.rangosPrecio = await getRangosPrecio();
  } catch (error) {
    errors.push(`Rangos de precio: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }

  // Si hay errores pero algunos datos se cargaron, devolver los datos parciales
  if (errors.length > 0) {
    console.warn("Errores parciales al cargar datos de impresiones:", errors);
    
    // Si no se pudo cargar ningún dato crítico, lanzar error
    if (results.tiposPapel.length === 0 && results.tiposColor.length === 0 && results.tiposImpresion.length === 0) {
      throw new Error(`No se pudieron cargar los datos críticos de impresión: ${errors.join(', ')}`);
    }
  }

  return results;
}