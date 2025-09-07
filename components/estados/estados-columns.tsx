import { ColumnDef } from "@tanstack/react-table";
import EstadosActions from "./estado-actions";

export type EstadoColumn = {
  id: string;
  nombre: string;
  color: string;
  es_inicial: boolean;
  es_final: boolean;
  estado_anterior: string | null;
  estado_siguiente: string | null;
};

// Opciones de colores primarios de Tailwind (igual que en categorías)
const coloresPrimarios = [
  { nombre: "Rojo", valor: "red", hex: "#ef4444" },
  { nombre: "Azul", valor: "blue", hex: "#3b82f6" },
  { nombre: "Verde", valor: "green", hex: "#22c55e" },
  { nombre: "Amarillo", valor: "yellow", hex: "#eab308" },
  { nombre: "Púrpura", valor: "purple", hex: "#a855f7" },
  { nombre: "Naranja", valor: "orange", hex: "#f97316" },
  { nombre: "Rosa", valor: "pink", hex: "#ec4899" },
  { nombre: "Gris", valor: "gray", hex: "#6b7280" },
  { nombre: "Negro", valor: "black", hex: "#000000" },
  { nombre: "Blanco", valor: "white", hex: "#ffffff" },
];

export const createEstadosColumns = (estadosExistentes: Array<{id: string; nombre: string}>): ColumnDef<EstadoColumn>[] => [
  {
    header: "Estado",    
    accessorKey: "nombre",
  },
  {
    header: "Color",
    accessorKey: "color",
    cell: ({ row }) => {
      const colorInfo = coloresPrimarios.find(color => color.valor === row.original.color);
      return (
        <div className="flex items-center gap-2">
          <div 
            className="w-4 h-4 rounded-full border border-gray-300"
            style={{ backgroundColor: colorInfo?.hex || "#6b7280" }}
          />
          <span className="text-sm font-medium">
            {colorInfo?.nombre || "Sin color"}
          </span>
        </div>
      );
    },
  },
  {
    header: "Tipo",
    accessorKey: "tipo",
    cell: ({ row }) => {
      const tipos = [];
      if (row.original.es_inicial) tipos.push("Inicial");
      if (row.original.es_final) tipos.push("Final");
      
      return (
        <div className="flex gap-1">
          {tipos.length > 0 ? (
            tipos.map((tipo) => (
              <span
                key={tipo}
                className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800"
              >
                {tipo}
              </span>
            ))
          ) : (
            <span className="text-sm text-muted-foreground">Intermedio</span>
          )}
        </div>
      );
    },
  },
  {
    header: "Flujo",
    accessorKey: "flujo",
    cell: ({ row }) => {
      const anterior = row.original.estado_anterior;
      const siguiente = row.original.estado_siguiente;
      
      const estadoAnterior = anterior ? estadosExistentes.find(e => e.id === anterior) : null;
      const estadoSiguiente = siguiente ? estadosExistentes.find(e => e.id === siguiente) : null;
      
      return (
        <div className="text-sm">
          {estadoAnterior && (
            <div className="text-muted-foreground">
              ← {estadoAnterior.nombre}
            </div>
          )}
          {estadoSiguiente && (
            <div className="text-muted-foreground">
              → {estadoSiguiente.nombre}
            </div>
          )}
          {!anterior && !siguiente && (
            <span className="text-muted-foreground">Sin conexiones</span>
          )}
        </div>
      );
    },
  },
  {
    header: "",
    accessorKey: "acciones",
    cell: ({ row }) => <EstadosActions id={row.original.id} />,
  },
];
