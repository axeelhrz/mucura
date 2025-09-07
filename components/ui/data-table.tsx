"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  FilterFn,
} from "@tanstack/react-table";

import {
  Table as UiTable,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  search?: boolean;
  pageSize?: number;
  showPagination?: boolean;
  onSelectionChange?: (selectedRows: TData[]) => void;
  className?: string;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  search = true,
  pageSize = 10,
  showPagination = true,
  onSelectionChange,
  className,
}: DataTableProps<TData, TValue>) {
  const [globalFilterValue, setGlobalFilterValue] = useState("");
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
  const [sorting, setSorting] = useState<SortingState>([]);

  const globalFilter: FilterFn<TData> = (row, columnIds, filterValue) => {
    return (
      row.original &&
      Object.values(row.original).some((value) =>
        String(value).toLowerCase().includes(String(filterValue).toLowerCase())
      )
    );
  };

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    globalFilterFn: globalFilter,
    state: {
      globalFilter: globalFilterValue,
      rowSelection,
      sorting,
    },
    onGlobalFilterChange: setGlobalFilterValue,
    onRowSelectionChange: (updater) => {
      const newSelection = typeof updater === 'function' ? updater(rowSelection) : updater;
      setRowSelection(newSelection);
      
      if (onSelectionChange) {
        const selectedRows = Object.keys(newSelection).map((rowId) => {
          const row = table.getRow(rowId);
          return row.original;
        });
        onSelectionChange(selectedRows);
      }
    },
    onSortingChange: setSorting,
    enableRowSelection: true,
    initialState: {
      pagination: {
        pageSize: pageSize,
      },
    },
  });

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGlobalFilterValue(event.target.value);
    table.setGlobalFilter(event.target.value);
  };

  return (
    <div>
      <div className="flex items-center gap-2 justify-between pb-4">
        <div className="flex-1">
          {search && (
            <Input
              placeholder="Buscar"
              value={globalFilterValue}
              onChange={handleSearchChange}
              className="max-w-sm"
            />
          )}
        </div>
      </div>
      <div className={`rounded-md border ${className}`}>
        <UiTable>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                  className={row.getIsSelected() ? "bg-muted/50" : ""}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No se encontraron resultados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </UiTable>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        {showPagination && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Anterior
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Siguiente
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
