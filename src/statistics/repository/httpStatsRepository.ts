import type { WebStat } from "../models/types"
import type { StatsRepository } from "./statsRepository"

const STATS_URL =
  "https://bitbucket.org/!api/2.0/snippets/tawkto/aA8zqE/4f62624a75da6d1b8dd7f70e53af8d36a1603910/files/webstats.json"

/**
 * HTTP implementation of StatsRepository.
 *
 * Responsible only for retrieving raw statistics from the remote JSON file.
 */  
export class HttpStatsRepository implements StatsRepository {
  async getStats(): Promise<WebStat[]> {
    const response = await fetch(STATS_URL)

    if (!response.ok) {
      throw new Error(`Failed to fetch stats. Status: ${response.status}`)
    }

    return response.json()
  }
}