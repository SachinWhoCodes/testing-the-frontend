"use client";

import { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface ColumnDef<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  size?: number;
  cell?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  title: string;
  columns: ColumnDef<T>[];
  data: T[];
  searchPlaceholder?: string;
  pageSize?: number;
  searchKeys?: (keyof T)[];
}

type SortDirection = "asc" | "desc" | null;

interface SortState {
  key: string;
  direction: SortDirection;
}

function getNestedValue<T>(row: T, key: string): unknown {
  return key
    .split(".")
    .reduce((obj, k) => (obj as Record<string, unknown>)?.[k], row as unknown);
}

function matchesSearch<T>(
  row: T,
  query: string,
  searchKeys: (keyof T)[],
): boolean {
  const q = query.toLowerCase();
  return searchKeys.some((k) =>
    String(row[k] ?? "")
      .toLowerCase()
      .includes(q),
  );
}

export function DataTable<T>({
  title,
  columns,
  data,
  searchPlaceholder = "Search...",
  pageSize = 10,
  searchKeys,
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortState>({ key: "", direction: null });
  const [page, setPage] = useState(0);

  const keys = searchKeys ?? (columns.map((c) => c.key) as (keyof T)[]);

  const filtered = useMemo(() => {
    const q = query.trim();
    return q ? data.filter((row) => matchesSearch(row, q, keys)) : data;
  }, [data, query, keys]);

  const sorted = useMemo(() => {
    if (!sort.key || !sort.direction) return filtered;
    return [...filtered].sort((a, b) => {
      const av = getNestedValue(a, sort.key);
      const bv = getNestedValue(b, sort.key);
      const cmp = String(av ?? "").localeCompare(String(bv ?? ""), undefined, {
        numeric: true,
      });
      return sort.direction === "asc" ? cmp : -cmp;
    });
  }, [filtered, sort]);

  const totalPages = Math.ceil(sorted.length / pageSize);
  const paginated = sorted.slice(page * pageSize, (page + 1) * pageSize);
  const from = sorted.length === 0 ? 0 : page * pageSize + 1;
  const to = Math.min((page + 1) * pageSize, sorted.length);

  function handleSort(key: string) {
    setSort((prev) => {
      if (prev.key !== key) return { key, direction: "asc" };
      if (prev.direction === "asc") return { key, direction: "desc" };
      return { key: "", direction: null };
    });
    setPage(0);
  }

  function handleSearch(value: string) {
    setQuery(value);
    setPage(0);
  }

  return (
    <div className="flex flex-col rounded-lg border border-border/60 bg-card overflow-hidden">
      <div className="shrink-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4  pt-4 pb-4 border-b border-border/50">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        <Input
          placeholder={searchPlaceholder}
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="h-8 max-w-xs text-xs rounded-full"
          aria-label={`Search ${title.toLowerCase()}`}
        />
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-x-auto grid">
          <table className="w-full min-w-full text-sm">
            <thead className="bg-muted/30">
              <tr className="border-b border-border/40">
                {columns.map((col) => (
                  <th
                    key={String(col.key)}
                    className={cn(
                      "px-4 py-3 text-left text-xs font-semibold text-muted-foreground whitespace-nowrap transition-colors select-none",
                      col.sortable && "cursor-pointer hover:bg-muted/50",
                    )}
                    style={
                      col.size
                        ? { width: col.size, minWidth: col.size }
                        : undefined
                    }
                    onClick={
                      col.sortable
                        ? () => handleSort(String(col.key))
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-1.5">
                      {col.header}
                      {col.sortable && (
                        <span className="text-muted-foreground/60">
                          {sort.key === String(col.key) ? (
                            sort.direction === "asc" ? (
                              <ChevronUp className="size-3.5" />
                            ) : (
                              <ChevronDown className="size-3.5" />
                            )
                          ) : (
                            <ChevronsUpDown className="size-3.5 opacity-40" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-card divide-y divide-border/30">
              {paginated.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="hover:bg-muted/20 transition-colors"
                >
                  {columns.map((col) => (
                    <td
                      key={String(col.key)}
                      className="px-4 py-3"
                      style={
                        col.size
                          ? { width: col.size, minWidth: col.size }
                          : undefined
                      }
                    >
                      {col.cell
                        ? col.cell(row)
                        : String(getNestedValue(row, String(col.key)) ?? "—")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty state */}
        {paginated.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 py-16">
            <svg
              width="48"
              height="48"
              fill="none"
              viewBox="0 0 48 48"
              className="text-muted-foreground/40"
            >
              <circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M16 20h16M16 24h12M16 28h8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="text-center">
              <p className="text-sm font-medium text-muted-foreground">
                No results found
              </p>
              <p className="text-xs text-muted-foreground/70 mt-1">
                Try adjusting your search or filters
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer - always at bottom */}
      <div className="shrink-0 flex items-center justify-between px-5 py-3 border-t border-border/50">
        <p className="text-xs text-muted-foreground">
          {sorted.length === 0
            ? "No results"
            : `${from}-${to} of ${sorted.length}`}
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7 rounded-full"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-3.5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7 rounded-full"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
            aria-label="Next page"
          >
            <ChevronRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
