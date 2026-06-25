import { useState } from "react"

import "./App.css"

import { HttpStatsRepository } from "./statistics/repository/httpStatsRepository"
import { StatisticsAggregator } from "./statistics/aggregator/statisticsAggregator"
import { StatisticsService } from "./statistics/service/statisticsService"

import { DashboardHeader } from "./components/DashboardHeader"
import { ActionButtons } from "./components/ActionButtons"
import { StatsChart } from "./components/StatsChart"
import { JsonViewer } from "./components/JsonViewer"

import type { WebsiteSummary } from "./statistics/models/types"
import type { ChartType } from "./components/StatsChart"

const statisticsService = new StatisticsService(
  new HttpStatsRepository(),
  new StatisticsAggregator()
)

// Dashboard shell: render work is O(1) and extra space is O(1); stats processing cost lives in the async service calls.
function App() {
  const [results, setResults] = useState<WebsiteSummary[]>([])
  const [chartType, setChartType] = useState<ChartType>("none")

  const loadAllStats = async () => {
    const data = await statisticsService.processStatistics()

    setResults(data)
    setChartType("none")
  }

  const loadFilteredStats = async () => {
    const startDate = new Date(2019, 3, 5)
    const endDate = new Date(2019, 3, 12)

    const data = await statisticsService.processStatistics(startDate, endDate)

    setResults(data)
    setChartType("none")
  }

  return (
    <div className="app-container">
      <DashboardHeader />

      <ActionButtons
        onLoadAllStats={loadAllStats}
        onLoadFilteredStats={loadFilteredStats}
        onShowChatsChart={() => setChartType("bar")}
        onShowMissedChatsChart={() => setChartType("missed")}
      />

      <StatsChart results={results} chartType={chartType} />

      <JsonViewer results={results} visible={chartType === "none"} />
    </div>
  )
}

export default App
