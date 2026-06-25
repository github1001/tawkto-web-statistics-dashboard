import type { WebStat, WebsiteSummary } from "../models/types"

/**
 * Aggregates raw website statistics into one summary per website.
 *
 * Time complexity: O(n)
 * - n = number of raw statistics records
 *
 * Space complexity: O(k)
 * - k = number of unique website IDs
 */
export class StatisticsAggregator {
  aggregate(
    stats: WebStat[],
    startDate?: Date,
    endDate?: Date
  ): WebsiteSummary[] {
    const summaryByWebsiteId = new Map<string, WebsiteSummary>()

    for (const stat of stats) {
      const statDate = new Date(stat.date)

      if (!this.isWithinDateRange(statDate, startDate, endDate)) {
        continue
      }

      const existingSummary = summaryByWebsiteId.get(stat.websiteId)

      if (existingSummary) {
        existingSummary.chats += stat.chats
        existingSummary.missedChats += stat.missedChats
        continue
      }

      summaryByWebsiteId.set(stat.websiteId, {
        websiteId: stat.websiteId,
        chats: stat.chats,
        missedChats: stat.missedChats,
      })
    }

    return Array.from(summaryByWebsiteId.values())
  }
  
  /**
   * Supports optional and partial date filtering:
   * - no dates: include all records
   * - startDate only: include records from startDate onward
   * - endDate only: include records up to endDate
   * - both dates: include records within the range
   */
  private isWithinDateRange(
    date: Date,
    startDate?: Date,
    endDate?: Date
  ): boolean {
    if (startDate && date < startDate) return false
    if (endDate && date > endDate) return false

    return true
  }
}