import type { WebStat } from "../models/types"

/**
 * Abstraction for loading raw website statistics.
 *
 * This allows the application to swap data sources without changing
 * business logic.
 */
export interface StatsRepository {
  getStats(): Promise<WebStat[]>
}