"use client";

import {
  Upload,
  FileText,
  ChevronDown,
  ChevronRight,
  X,
  Files,
  PaintBucket,
  File,
  FileSpreadsheet,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";
import {
  TipoPapel,
  TipoColor,
  TipoImpresion,
  RangoPrecio,
} from "@/lib/impresiones";
import { usePedidoStore } from "@/hooks/use-pedido";

// Configuración de tipos (ahora vienen como props)
interface ImpresionesCotizadorProps {
  tiposPapel: TipoPapel[];
  tiposColor: TipoColor[];
  tiposImpresion: TipoImpresion[];
  rangosPrecio: RangoPrecio[];
}

interface ArchivoPDF {
  file: File;
  nombre: string;
  paginas: number;
  copias: number;
}

export default function ImpresionesCotizador({
  tiposPapel,
  tiposColor,
  tiposImpresion,
  rangosPrecio,
}: ImpresionesCotizadorProps) {
  const [selectedPapel, setSelectedPapel] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedCara, setSelectedCara] = useState<string | null>(null);
  const [archivos, setArchivos] = useState<ArchivoPDF[]>([]);
  const [instruccionesAbiertas, setInstruccionesAbiertas] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [procesando, setProcesando] = useState(false);

  // Hook para manejar el pedido
  const { agregarImpresion } = usePedidoStore();

  // Función para obtener el número de páginas de un PDF
  const obtenerPaginasPDF = async (file: File): Promise<number> => {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pageCount = pdfDoc.getPageCount();
      return pageCount;
    } catch (error) {
      console.error("❌ Error al leer PDF:", error);
      toast.error(`Error al leer el archivo ${file.name}`);
      return 0;
    }
  };

  // Función para calcular el precio total basado en páginas
  const calcularPrecio = () => {
    if (!selectedPapel || !selectedColor || !selectedCara) return 0;

    const papel = tiposPapel.find((t) => t.id === selectedPapel);
    const color = tiposColor.find((c) => c.id === selectedColor);
    const tipo = tiposImpresion.find((t) => t.id === selectedCara);

    if (!papel || !color || !tipo) return 0;

    const precioBase = getPrecioPorPaginaConRango(papel.id, color.id, tipo.id);

    // Calcular total de páginas considerando copias
    const totalPaginas = archivos.reduce((total, archivo) => {
      return total + archivo.paginas * archivo.copias;
    }, 0);

    const rango = getRangoDescuentoActivo();
    const descuento = 0; // Sin descuentos por ahora

    const precioTotal = precioBase * totalPaginas;

    return precioTotal;
  };

  // Función para obtener el precio de una página usando el rango más bajo (más caro)
  const getPrecioUnaPagina = (
    papelId: string,
    colorId: string,
    tipoId: string
  ) => {
    // Buscar el rango más bajo para el papel (más caro)
    const rangosPapel = rangosPrecio.filter(
      (r) =>
        r.impresion_papel_id === papelId &&
        r.impresion_color_id === null &&
        r.impresion_tipo_id === null &&
        r.desde &&
        r.hasta
    );

    let precioPapel = 0;
    if (rangosPapel.length > 0) {
      const rangoMasBajo = rangosPapel.reduce((min, r) => {
        return Number(r.desde) < Number(min.desde) ? r : min;
      });
      precioPapel = rangoMasBajo.precio || 0;
    }

    // Precio fijo del color
    const precioColor = getPrecioColor(colorId);

    // Precio del tipo usando rangos (como el papel)
    const precioTipo = getRangoTipo(tipoId);

    const precioTotal = precioPapel + precioColor + precioTipo;

    return precioTotal;
  };

  // Función para calcular el ahorro por página
  const calcularAhorroPorPagina = () => {
    if (!selectedPapel || !selectedColor || !selectedCara) return 0;

    const totalPaginas = archivos.reduce((total, archivo) => {
      return total + archivo.paginas * archivo.copias;
    }, 0);

    if (totalPaginas <= 1) return 0; // No hay ahorro con 1 página

    // Calcular precio usando el rango más bajo (más caro)
    const precioUnaPagina = getPrecioUnaPagina(
      selectedPapel,
      selectedColor,
      selectedCara
    );

    // Calcular precio actual con el rango correspondiente
    const precioActual = calcularPrecio();

    // Calcular ahorro total
    const precioSinDescuento = precioUnaPagina * totalPaginas;
    const ahorroTotal = precioSinDescuento - precioActual;
    const ahorroPorPagina = ahorroTotal / totalPaginas;

    return ahorroPorPagina;
  };

  // Función para obtener el rango actual basado en total de páginas
  const getRangoActual = () => {
    return getRangoDescuentoActivo();
  };

  // Función para buscar rangos específicos de papel
  const getRangoPapel = (papelId: string) => {
    const totalPaginas = archivos.reduce((total, archivo) => {
      return total + archivo.paginas * archivo.copias;
    }, 0);

    if (totalPaginas === 0) return 0;

    // Buscar rangos específicos para este papel
    const rangosPapel = rangosPrecio.filter(
      (r) =>
        r.impresion_papel_id === papelId &&
        r.impresion_color_id === null &&
        r.impresion_tipo_id === null &&
        r.desde &&
        r.hasta
    );

    // Buscar el rango que corresponde a la cantidad de páginas
    const rangoPrecio = rangosPapel.find(
      (r) => totalPaginas >= Number(r.desde) && totalPaginas <= Number(r.hasta)
    );

    if (rangoPrecio) {
      return rangoPrecio.precio || 0;
    }

    // Si no encuentra rango específico, buscar el rango más alto disponible
    if (rangosPapel.length > 0) {
      const rangoMasAlto = rangosPapel.reduce((max, r) => {
        return Number(r.hasta) > Number(max.hasta) ? r : max;
      });

      return rangoMasAlto.precio || 0;
    }

    return 0;
  };

  // Función para buscar rangos específicos de tipo
  const getRangoTipo = (tipoId: string) => {
    const totalPaginas = archivos.reduce((total, archivo) => {
      return total + archivo.paginas * archivo.copias;
    }, 0);

    if (totalPaginas === 0) return 0;

    // Buscar rangos específicos para este tipo
    const rangosTipo = rangosPrecio.filter(
      (r) =>
        r.impresion_tipo_id === tipoId &&
        r.impresion_papel_id === null &&
        r.impresion_color_id === null &&
        r.desde &&
        r.hasta
    );

    // Buscar el rango que corresponde a la cantidad de páginas
    const rangoPrecio = rangosTipo.find(
      (r) => totalPaginas >= Number(r.desde) && totalPaginas <= Number(r.hasta)
    );

    if (rangoPrecio) {
      return rangoPrecio.precio || 0;
    }

    // Si no encuentra rango específico, buscar el rango más alto disponible
    if (rangosTipo.length > 0) {
      const rangoMasAlto = rangosTipo.reduce((max, r) => {
        return Number(r.hasta) > Number(max.hasta) ? r : max;
      });

      return rangoMasAlto.precio || 0;
    }

    return 0;
  };

  // Función para obtener el precio fijo del color
  const getPrecioColor = (colorId: string) => {
    const color = tiposColor.find((c) => c.id === colorId);
    const precio = color?.precio || 0;

    return precio;
  };

  // Función para obtener el precio por página según el rango activo
  const getPrecioPorPaginaConRango = (
    papelId: string,
    colorId: string,
    tipoId: string
  ) => {
    const totalPaginas = archivos.reduce((total, archivo) => {
      return total + archivo.paginas * archivo.copias;
    }, 0);

    if (totalPaginas === 0) return 0;

    // Sumar los precios específicos de cada tipo
    const precioPapel = getRangoPapel(papelId);
    const precioColor = getPrecioColor(colorId); // Cambiado a precio fijo
    const precioTipo = getRangoTipo(tipoId);

    const precioTotal = precioPapel + precioColor + precioTipo;

    return precioTotal;
  };

  // Función para obtener el rango de descuento activo
  const getRangoDescuentoActivo = () => {
    const totalPaginas = archivos.reduce((total, archivo) => {
      return total + archivo.paginas * archivo.copias;
    }, 0);

    // Por ahora, sin descuentos hasta que tengamos la tabla de descuentos en la BD

    return null; // Sin descuentos por ahora
  };

  // Función para obtener el precio por página
  const getPrecioPorPagina = () => {
    if (!selectedPapel || !selectedColor || !selectedCara) return 0;

    const papel = tiposPapel.find((t) => t.id === selectedPapel);
    const color = tiposColor.find((c) => c.id === selectedColor);
    const tipo = tiposImpresion.find((t) => t.id === selectedCara);

    if (!papel || !color || !tipo) return 0;

    return getPrecioPorPaginaConRango(papel.id, color.id, tipo.id);
  };

  // Función para procesar archivos
  const procesarArchivos = async (files: File[]) => {
    setProcesando(true);

    try {
      // Filtrar solo PDFs
      const pdfFiles = files.filter((file) => file.type === "application/pdf");

      if (pdfFiles.length !== files.length) {
        toast.error("Solo se permiten archivos PDF");
      }

      if (pdfFiles.length === 0) {
        setProcesando(false);
        return;
      }

      // Procesar cada PDF para obtener el número de páginas
      const archivosConPaginas: ArchivoPDF[] = [];

      for (const file of pdfFiles) {
        const paginas = await obtenerPaginasPDF(file);
        if (paginas > 0) {
          archivosConPaginas.push({
            file,
            nombre: file.name,
            paginas,
            copias: 1,
          });
        }
      }

      setArchivos((prev) => [...prev, ...archivosConPaginas]);
      toast.success(
        `${archivosConPaginas.length} archivo(s) PDF agregado(s) correctamente`
      );
    } catch (error) {
      console.error("❌ Error procesando archivos:", error);
      toast.error("Error al procesar los archivos");
    } finally {
      setProcesando(false);
    }
  };

  // Función para manejar la selección de archivos
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      await procesarArchivos(files);
      // Limpiar el input para permitir seleccionar el mismo archivo nuevamente
      e.target.value = "";
    }
  };

  // Funciones para drag and drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      await procesarArchivos(files);
    }
  };

  // Función para remover archivo
  const removeFile = (index: number) => {
    setArchivos(archivos.filter((_, i) => i !== index));
  };

  // Función para cambiar el número de copias
  const cambiarCopias = (index: number, nuevasCopias: number) => {
    if (nuevasCopias < 1) return;

    setArchivos((prev) =>
      prev.map((archivo, i) =>
        i === index ? { ...archivo, copias: nuevasCopias } : archivo
      )
    );
  };

  const handleRealizarPedido = () => {
    if (!selectedPapel || !selectedColor || !selectedCara) {
      toast.error("Por favor completa todas las selecciones");
      return;
    }

    if (archivos.length === 0) {
      toast.error("Por favor selecciona al menos un archivo para imprimir");
      return;
    }

    const papel = tiposPapel.find((t) => t.id === selectedPapel);
    const color = tiposColor.find((c) => c.id === selectedColor);
    const tipo = tiposImpresion.find((t) => t.id === selectedCara);

    if (!papel || !color || !tipo) {
      toast.error("Error al procesar las selecciones");
      return;
    }

    // Calcular el precio por página
    const precioPorPagina = getPrecioPorPaginaConRango(papel.id, color.id, tipo.id);

    // Agregar cada archivo al pedido
    archivos.forEach((archivo) => {
      const archivoImpresion = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        file: archivo.file,
        nombre: archivo.nombre,
        paginas: archivo.paginas,
        copias: archivo.copias,
      };

      const especificaciones = {
        papel: papel.papel || "Sin nombre",
        color: color.color || "Sin nombre", 
        cara: tipo.tipo || "Sin nombre",
        precio: precioPorPagina,
        papelId: papel.id,
        colorId: color.id,
        tipoId: tipo.id,
      };

      agregarImpresion(archivoImpresion, especificaciones);
    });

    // Limpiar el formulario después de agregar
    setArchivos([]);
    setSelectedPapel(null);
    setSelectedColor(null);
    setSelectedCara(null);

    toast.success(`¡${archivos.length} impresión${archivos.length > 1 ? 'es' : ''} agregada${archivos.length > 1 ? 's' : ''} al pedido!`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Título principal */}
      <div className="text-center space-y-2">
        <div className="text-center">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Impresiones
          </h2>
          <div className="w-16 h-px bg-gray-300 mx-auto"></div>
        </div>
        <h1 className="font-bold text-gray-900">
          Haz tus impresiones y retira en nuestros locales
        </h1>
        <p className="text-xs text-gray-600 max-w-2xl mx-auto">
          Cotiza tu pedido de impresión en segundos. Selecciona tus preferencias
          y recoge tus copias cuando estén listas.
        </p>
      </div>

      {/* Sección de instrucciones compacta */}
      <Card className="bg-blue-50 border-blue-200 px-4">
        <button
          onClick={() => setInstruccionesAbiertas(!instruccionesAbiertas)}
          className="w-full flex items-center justify-between text-left rounded-md hover:cursor-pointer hover:bg-blue-100 p-2 transition-colors"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-semibold text-blue-900">
              ¿Cómo funciona? (Click para{" "}
              {instruccionesAbiertas ? "ocultar" : "ver más"})
            </h2>
          </div>
          {instruccionesAbiertas ? (
            <ChevronDown className="w-5 h-5 text-blue-600" />
          ) : (
            <ChevronRight className="w-5 h-5 text-blue-600" />
          )}
        </button>

        {instruccionesAbiertas && (
          <div className="mt-3 pt-3 border-t border-blue-200 space-y-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div>
                <p>
                  <strong>1.</strong> Sube tus archivos PDF
                </p>
                <p>
                  <strong>2.</strong> Selecciona papel 
                </p>
                <p>
                  <strong>3.</strong> Elige color o B/N 
                </p>
              </div>
              <div>
                <p>
                  <strong>4.</strong> Una o doble faz
                </p>
                <p>
                  <strong>5.</strong> Ajusta el número de copias por archivo
                </p>
                <p>
                  <strong>6.</strong> Los descuentos se aplican por total de
                  páginas
                </p>
              </div>
            </div>
            <p className="text-blue-700 font-medium text-sm pt-2 border-t border-blue-200">
              📍 Retira tus copias en el local de tu elección.
            </p>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Columna derecha - Resumen y archivos */}
        <div className="lg:col-span-2 space-y-6">
          {/* Selector de archivos */}
          <Card>
            <CardHeader>
              <CardTitle>Archivos PDF para Imprimir</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className={`border-2 border-dashed p-6 text-center transition-colors ${
                  isDragOver
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">
                  Arrastra archivos PDF aquí o haz clic para seleccionar
                </p>

                {/* Botón directo que abre el selector de archivos */}
                <Button
                  variant="outline"
                  disabled={procesando}
                  onClick={() =>
                    document.getElementById("file-upload")?.click()
                  }
                  className="mb-2"
                >
                  {procesando ? "Procesando..." : "Seleccionar Archivos PDF"}
                </Button>

                <input
                  type="file"
                  multiple
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Solo archivos PDF (.pdf)
                </p>
              </div>

              {/* Lista de archivos seleccionados */}
              {archivos.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">
                    Archivos seleccionados:
                  </h4>
                  {archivos.map((archivo, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-50 border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <button
                            onClick={() => {
                              const url = URL.createObjectURL(archivo.file);
                              window.open(url, "_blank");
                            }}
                            className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline cursor-pointer truncate max-w-[200px]"
                            title="Haz clic para abrir el PDF en una nueva ventana"
                          >
                            {archivo.nombre}
                          </button>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFile(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs text-gray-600">
                        <div>
                          <span className="font-medium">Páginas:</span>{" "}
                          {archivo.paginas}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Copias:</span>
                          <div className="flex items-center border rounded">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                cambiarCopias(index, archivo.copias - 1)
                              }
                              disabled={archivo.copias <= 1}
                              className="px-2 py-1 h-auto text-xs"
                            >
                              -
                            </Button>
                            <span className="px-2 py-1 min-w-[2rem] text-center">
                              {archivo.copias}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                cambiarCopias(index, archivo.copias + 1)
                              }
                              className="px-2 py-1 h-auto text-xs"
                            >
                              +
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="text-xs text-gray-500 mt-2">
                        Total páginas: {archivo.paginas * archivo.copias}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
          {/* Columna izquierda - Selecciones */}
          <Card>
            <CardContent className="space-y-6">
              {/* Selección de tipo de papel */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Papel</h2>
                  {archivos.length > 0 && (
                    <span className="text-xs text-gray-500">
                      {archivos.reduce(
                        (total, archivo) =>
                          total + archivo.paginas * archivo.copias,
                        0
                      )}{" "}
                      páginas
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {tiposPapel.map((papel) => {
                    const totalPaginas = archivos.reduce(
                      (total, archivo) =>
                        total + archivo.paginas * archivo.copias,
                      0
                    );

                    // Si hay archivos, mostrar precios específicos para este papel
                    let precioInfo = "Agrege un archivo para ver los precios";
                    if (totalPaginas > 0) {
                      const precioPapel = getRangoPapel(papel.id);

                      if (precioPapel > 0) {
                        precioInfo = `$${precioPapel.toLocaleString()}/página`;
                      } else {
                        precioInfo = "Sin precios configurados";
                      }
                    }

                    return (
                      <Card
                        key={papel.id}
                        className={`cursor-pointer transition-all duration-300 ${
                          selectedPapel === papel.id
                            ? "ring-2 ring-blue-500 bg-blue-50"
                            : "hover:bg-gray-50"
                        }`}
                        onClick={() => setSelectedPapel(papel.id)}
                      >
                        <div className="text-center">
                          <h3 className="font-bold text-sm flex items-center justify-center gap-2">
                            {papel.papel || "Sin nombre"}
                            <File className="w-4 h-4" />
                          </h3>
                          <p className="text-xs text-gray-600 mb-2">
                            Tipo de papel disponible
                          </p>
                          <p className="text-xs font-medium text-green-600">
                            {precioInfo}
                          </p>
                          {/* {totalPaginas > 0 && (
                            <p className="text-xs text-blue-600 mt-1">
                              Rango: {totalPaginas} páginas
                            </p>
                          )} */}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Selección de color */}
              <div>
                <h2 className="font-semibold mb-4">Color</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tiposColor.map((color) => (
                    <Card
                      key={color.id}
                      className={`cursor-pointer transition-all duration-300  ${
                        selectedColor === color.id
                          ? "ring-2 ring-blue-500 bg-blue-50"
                          : "hover:bg-gray-50"
                      }`}
                      onClick={() => setSelectedColor(color.id)}
                    >
                      <div className="text-center">
                        <h3 className="font-semibold text-sm flex items-center justify-center gap-2">
                          {color.color || "Sin nombre"}
                          <PaintBucket
                            className={`w-4 h-4 ${
                              color.color === "Color"
                                ? "text-primary"
                                : "text-black"
                            }`}
                          />
                        </h3>
                        <p className="text-xs text-gray-600 mb-2">
                          {color.precio && color.precio > 100
                            ? "Precio adicional"
                            : "Precio estándar"}
                        </p>
                        <p className="text-xs font-medium text-green-600">
                          {color.precio
                            ? `$${color.precio.toLocaleString()}`
                            : "Sin precio"}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Selección de cara */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Caras</h2>
                  {archivos.length > 0 && (
                    <span className="text-xs text-gray-500">
                      {archivos.reduce(
                        (total, archivo) =>
                          total + archivo.paginas * archivo.copias,
                        0
                      )}{" "}
                      páginas
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tiposImpresion.map((tipo) => {
                    const totalPaginas = archivos.reduce(
                      (total, archivo) =>
                        total + archivo.paginas * archivo.copias,
                      0
                    );

                    // Si hay archivos, mostrar precios específicos para este tipo
                    let precioInfo = "Agregue un archivo para ver los precios";
                    if (totalPaginas > 0) {
                      const precioTipo = getRangoTipo(tipo.id);

                      if (precioTipo > 0) {
                        precioInfo = `$${precioTipo.toLocaleString()}/página`;
                      } else {
                        precioInfo = "Sin precios configurados";
                      }
                    }

                    return (
                      <Card
                        key={tipo.id}
                        className={`cursor-pointer transition-all duration-300  ${
                          selectedCara === tipo.id
                            ? "ring-2 ring-blue-500 bg-blue-50"
                            : "hover:bg-gray-50"
                        }`}
                        onClick={() => setSelectedCara(tipo.id)}
                      >
                        <div className="text-center">
                          <h3 className="font-semibold text-sm flex items-center justify-center gap-2">
                            {tipo.tipo || "Sin nombre"}
                            {tipo.tipo === "Una Cara" ? (
                              <FileSpreadsheet className="w-4 h-4" />
                            ) : (
                              <Files className="w-4 h-4" />
                            )}
                          </h3>
                          <p className="text-xs text-gray-600 mb-2">
                            Tipo de impresión
                          </p>
                          <p className="text-xs font-medium text-green-600">
                            {precioInfo}
                          </p>
                          {/* {totalPaginas > 0 && (
                            <p className="text-xs text-blue-600 mt-1">
                              Rango: {totalPaginas} páginas
                            </p>
                          )} */}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumen del pedido */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Resumen de la Impresión</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-sm">Papel</h4>
                  <p
                    className={`text-xs ${
                      selectedPapel ? "text-gray-600" : "text-gray-400 italic"
                    }`}
                  >
                    {selectedPapel
                      ? tiposPapel.find((t) => t.id === selectedPapel)?.papel ||
                        "No encontrado"
                      : "No seleccionado"}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Color</h4>
                  <p
                    className={`text-xs ${
                      selectedColor ? "text-gray-600" : "text-gray-400 italic"
                    }`}
                  >
                    {selectedColor
                      ? tiposColor.find((c) => c.id === selectedColor)?.color ||
                        "No encontrado"
                      : "No seleccionado"}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Cara</h4>
                  <p
                    className={`text-xs ${
                      selectedCara ? "text-gray-600" : "text-gray-400 italic"
                    }`}
                  >
                    {selectedCara
                      ? tiposImpresion.find((c) => c.id === selectedCara)
                          ?.tipo || "No encontrado"
                      : "No seleccionado"}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Total Páginas</h4>
                  <p className="text-xs text-gray-600">
                    {archivos.reduce(
                      (total, archivo) =>
                        total + archivo.paginas * archivo.copias,
                      0
                    )}{" "}
                    páginas
                  </p>
                </div>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Precio por página</span>
                  <span className="text-sm">
                    {selectedPapel && selectedColor && selectedCara
                      ? `$${getPrecioPorPagina().toLocaleString()}`
                      : "$0"}
                  </span>
                </div>
                {/* Ahorro por página */}
                {selectedPapel &&
                  selectedColor &&
                  selectedCara &&
                  calcularAhorroPorPagina() > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Ahorro por página</span>
                      <span>${calcularAhorroPorPagina().toLocaleString()}</span>
                    </div>
                  )}

                <div className="flex justify-between">
                  <span className="text-sm">Subtotal</span>
                  <span className="text-sm">
                    {selectedPapel && selectedColor && selectedCara
                      ? `$${(
                          getPrecioPorPagina() *
                          archivos.reduce(
                            (total, archivo) =>
                              total + archivo.paginas * archivo.copias,
                            0
                          )
                        ).toLocaleString()}`
                      : "$0"}
                  </span>
                </div>

                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total</span>
                  <span>
                    {selectedPapel && selectedColor && selectedCara
                      ? `$${calcularPrecio().toLocaleString()}`
                      : "$0"}
                  </span>
                </div>
              </div>

              {/* Rango de descuento removido - se implementará cuando tengamos la tabla de descuentos */}

              {/* Mensaje cuando no hay selecciones completas */}
              {(!selectedPapel || !selectedColor || !selectedCara) && (
                <div className="w-full p-3 bg-gray-50 border border-gray-200">
                  <p className="text-sm text-gray-600 text-center">
                    Completa todas las selecciones para ver el precio final
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
          {/* Botón de realizar pedido */}
          <Button
            className="w-full"
            onClick={handleRealizarPedido}
            disabled={
              !selectedPapel ||
              !selectedColor ||
              !selectedCara ||
              archivos.length === 0
            }
          >
            Agregar al Pedido{" "}
          </Button>
        </div>
      </div>
    </div>
  );
}
