import { describe, expect, it } from "vitest"
import { StatisticsAggregator } from "./statisticsAggregator"
import type { WebStat } from "../models/types"

describe("StatisticsAggregator", () => {
  const aggregator = new StatisticsAggregator()

  const stats: WebStat[] = [
    {
      websiteId: "site-1",
      date: "2019-04-01T00:00:00.000Z",
      chats: 10,
      missedChats: 1,
    },
    {
      websiteId: "site-1",
      date: "2019-04-02T00:00:00.000Z",
      chats: 20,
      missedChats: 2,
    },
    {
      websiteId: "site-2",
      date: "2019-04-02T00:00:00.000Z",
      chats: 5,
      missedChats: 0,
    },
  ]

  it("aggregates chats and missed chats by website ID", () => {
    const result = aggregator.aggregate(stats)

    expect(result).toEqual([
      {
        websiteId: "site-1",
        chats: 30,
        missedChats: 3,
      },
      {
        websiteId: "site-2",
        chats: 5,
        missedChats: 0,
      },
    ])
  })

  it("filters using both start date and end date", () => {
    const result = aggregator.aggregate(
      stats,
      new Date("2019-04-02T00:00:00.000Z"),
      new Date("2019-04-02T00:00:00.000Z")
    )

    expect(result).toEqual([
      {
        websiteId: "site-1",
        chats: 20,
        missedChats: 2,
      },
      {
        websiteId: "site-2",
        chats: 5,
        missedChats: 0,
      },
    ])
  })

  it("supports start date only", () => {
    const result = aggregator.aggregate(
      stats,
      new Date("2019-04-02T00:00:00.000Z")
    )

    expect(result.length).toBe(2)
  })

  it("supports end date only", () => {
    const result = aggregator.aggregate(
      stats,
      undefined,
      new Date("2019-04-01T00:00:00.000Z")
    )

    expect(result).toEqual([
      {
        websiteId: "site-1",
        chats: 10,
        missedChats: 1,
      },
    ])
  })
})