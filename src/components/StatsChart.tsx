import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"

import type { WebsiteSummary } from "../statistics/models/types"

export type ChartType = "none" | "bar" | "missed"

type StatsChartProps = {
  results: WebsiteSummary[]
  chartType: ChartType
}

// Chart rendering is O(n) time in the number of summaries and O(1) extra space beyond the input data.
export function StatsChart({ results, chartType }: StatsChartProps) {
  if (chartType === "none") {
    return null
  }

  if (results.length === 0) {
    return (
      <p className="warning-text">
        Please load statistics before viewing charts.
      </p>
    )
  }

  return (
    <div className="chart-container">
      <ResponsiveContainer>
        <BarChart data={results}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="websiteId" />
          <YAxis />
          <Tooltip />

          {chartType === "bar" && <Bar dataKey="chats" name="Chats" />}

          {chartType === "missed" && (
            <Bar dataKey="missedChats" name="Missed Chats" />
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}