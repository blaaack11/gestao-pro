"use client"

import type { ReactNode } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Column {
  key: string
  label: string
  render?: (value: any) => ReactNode
  align?: "left" | "center" | "right"
}

interface DataTableProps {
  columns: Column[]
  data: Record<string, any>[]
  searchPlaceholder?: string
  onSearch?: (term: string) => void
  loading?: boolean
}

export function DataTable({ columns, data, searchPlaceholder, onSearch, loading }: DataTableProps) {
  return (
    <Card className="bg-card border-border/50 p-6">
      {searchPlaceholder && onSearch && (
        <Input
          placeholder={searchPlaceholder}
          onChange={(e) => onSearch(e.target.value)}
          className="mb-6 bg-input border-border/50"
        />
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50 text-sm text-muted-foreground">
              {columns.map((col) => (
                <th key={col.key} className={`py-3 px-4 text-${col.align || "left"}`}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className={`py-4 px-4 text-sm text-${col.align || "left"}`}>
                    {col.render ? col.render(row[col.key]) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
