import type { WebsiteSummary } from "../models/types"
import type { StatsRepository } from "../repository/statsRepository"
import { StatisticsAggregator } from "../aggregator/statisticsAggregator"

/**
 * Application service responsible for processing website statistics.
 *
 * It does not know where the data comes from.
 * The data source is provided through StatsRepository.
 */
export class StatisticsService {

  private readonly statsRepository: StatsRepository
  private readonly statisticsAggregator: StatisticsAggregator

  constructor(
    statsRepository: StatsRepository,
    statisticsAggregator: StatisticsAggregator
  ) {
    this.statsRepository = statsRepository
    this.statisticsAggregator = statisticsAggregator
  }

  async processStatistics(
    startDate?: Date,
    endDate?: Date
  ): Promise<WebsiteSummary[]> {

    const stats = await this.statsRepository.getStats()

    return this.statisticsAggregator.aggregate(
      stats,
      startDate,
      endDate
    )
  }
}