import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import Skeleton from "@/components/common/Skeleton";
import { Button } from "@/components/ui/button";

export interface TableColumn<T> {
  key: string;
  header: string;
  widthClassName?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  getRowKey: (row: T) => string | number;
  onRowClick?: (row: T) => void;
  page?: number;
  totalPages?: number;
  onPrevPage?: () => void;
  onNextPage?: () => void;
}

export default function DataTable<T>({
  columns,
  data,
  loading,
  emptyMessage = "No records found",
  getRowKey,
  onRowClick,
  page,
  totalPages,
  onPrevPage,
  onNextPage,
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 ${column.widthClassName ?? ""}`}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {loading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index}>
                    <td colSpan={columns.length} className="p-4">
                      <Skeleton className="h-9 w-full" />
                    </td>
                  </tr>
                ))
              : null}

            {!loading && data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-8 text-center text-sm text-slate-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : null}

            {!loading
              ? data.map((row) => (
                  <tr
                    key={getRowKey(row)}
                    className={onRowClick ? "cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40" : ""}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                  >
                    {columns.map((column) => (
                      <td key={column.key} className="px-4 py-3 text-sm text-slate-700 dark:text-slate-200">
                        {column.render(row)}
                      </td>
                    ))}
                  </tr>
                ))
              : null}
          </tbody>
        </table>
      </div>

      {typeof page === "number" && typeof totalPages === "number" && totalPages > 0 ? (
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-3 dark:border-slate-800">
          <Button variant="outline" size="sm" disabled={page <= 0} onClick={onPrevPage}>
            <ChevronLeft className="mr-1 h-4 w-4" /> Prev
          </Button>
          <span className="text-sm text-slate-600 dark:text-slate-300">
            Page {page + 1} of {totalPages}
          </span>
          <Button variant="outline" size="sm" disabled={page + 1 >= totalPages} onClick={onNextPage}>
            Next <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
