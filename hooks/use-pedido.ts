"use client"

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Interfaces para el pedido
export interface ArchivoImpresion {
  id: string;
  file: File;
  nombre: string;
  paginas: number;
  copias: number;
}

export interface EspecificacionesImpresion {
  papel: string;
  color: string;
  cara: string;
  precio: number;
  // IDs para evitar consultas adicionales
  papelId: string;
  colorId: string;
  tipoId: string;
}

export interface ItemPedido {
  id: string;
  archivo: ArchivoImpresion;
  especificaciones: EspecificacionesImpresion;
  cantidad: number;
  subtotal: number;
}

export interface Pedido {
  items: ItemPedido[];
  localSeleccionado: string | null;
  total: number;
}

// Hook para manejar el estado del pedido
export const usePedidoStore = create<Pedido & {
  // Acciones
  agregarImpresion: (archivo: ArchivoImpresion, especificaciones: EspecificacionesImpresion) => void;
  quitarImpresion: (id: string) => void;
  actualizarCantidad: (id: string, cantidad: number) => void;
  seleccionarLocal: (localId: string) => void;
  limpiarPedido: () => void;
  calcularTotal: () => number;
}>()(
  persist(
    (set, get) => ({
      // Estado inicial
      items: [],
      localSeleccionado: null,
      total: 0,

      // Acciones
      agregarImpresion: (archivo, especificaciones) => {
        const nuevoItem: ItemPedido = {
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          archivo,
          especificaciones,
          cantidad: 1,
          subtotal: especificaciones.precio * archivo.copias,
        };

        set((state) => ({
          items: [...state.items, nuevoItem],
          total: state.total + nuevoItem.subtotal,
        }));
      },

      quitarImpresion: (id) => {
        set((state) => {
          const itemToRemove = state.items.find(item => item.id === id);
          if (!itemToRemove) return state;

          return {
            items: state.items.filter(item => item.id !== id),
            total: state.total - itemToRemove.subtotal,
          };
        });
      },

      actualizarCantidad: (id, cantidad) => {
        set((state) => {
          const updatedItems = state.items.map(item => {
            if (item.id === id) {
              const subtotalAnterior = item.subtotal;
              const nuevoSubtotal = item.especificaciones.precio * item.archivo.copias * cantidad;
              return {
                ...item,
                cantidad,
                subtotal: nuevoSubtotal,
              };
            }
            return item;
          });

          const nuevoTotal = updatedItems.reduce((sum, item) => sum + item.subtotal, 0);

          return {
            items: updatedItems,
            total: nuevoTotal,
          };
        });
      },

      seleccionarLocal: (localId) => {
        set({ localSeleccionado: localId });
      },

      limpiarPedido: () => {
        set({
          items: [],
          localSeleccionado: null,
          total: 0,
        });
      },

      calcularTotal: () => {
        const state = get();
        return state.items.reduce((sum, item) => sum + item.subtotal, 0);
      },
    }),
    {
      name: 'pedido-storage', // nombre para el localStorage
      partialize: (state) => ({
        items: state.items,
        localSeleccionado: state.localSeleccionado,
        total: state.total,
      }),
    }
  )
);
