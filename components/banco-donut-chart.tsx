"use client"

import { useState } from "react"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

interface BancoDunutChartProps {
  data: Array<{ name: string; value: number }>
  colors: Record<string, string>
  onHover: (banco: { name: string; value: number } | null) => void
  totalMes: number
}

export function BancoDunutChart({ data, colors, onHover, totalMes }: BancoDunutChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const handleMouseEnter = (index: number) => {
    setActiveIndex(index)
    onHover(data[index])
  }

  const handleMouseLeave = () => {
    setActiveIndex(null)
    onHover(null)
  }

  return (
    <div className="w-full h-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={2}
            dataKey="value"
            animationBegin={0}
            animationDuration={800}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => {
              const color = colors[entry.name] || "#6b7280"
              const isActive = activeIndex === index
              const opacity = activeIndex === null ? 1 : isActive ? 1 : 0.4

              return (
                <Cell
                  key={`cell-${index}`}
                  fill={color}
                  opacity={opacity}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    cursor: "pointer",
                    transition: "opacity 0.3s ease",
                    filter: isActive ? "drop-shadow(0 0 8px rgba(0,0,0,0.3))" : "none",
                  }}
                />
              )
            })}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
