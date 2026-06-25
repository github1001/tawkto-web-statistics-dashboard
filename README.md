# Tawk.to Web Statistics Dashboard

A React + TypeScript application that retrieves web chat statistics, aggregates total chats and missed chats by website ID, supports optional date filtering, and displays the results as JSON or charts.

The project was built with a production-style structure focusing on:

* Linear time complexity
* SOLID principles
* Separation of concerns
* Readability and documentation
* Unit testing
* React UI visualization

---

## Features

* Fetches raw web statistics from the provided remote Bitbucket JSON URL
* Aggregates total chats and missed chats per website ID
* Supports optional date filtering
* Supports partial date filtering:

  * start date only
  * end date only
  * both start and end dates
  * no dates
* Displays aggregated results as formatted JSON
* Displays chart visualizations using Recharts
* Includes unit tests for aggregation and date filtering logic
* Uses a clean component-based React structure

---

## Tech Stack

* React
* TypeScript
* Vite
* Recharts
* Vitest
* CSS

---

## Project Structure

```text
src/
  assets/
    parrot.svg

  components/
    ActionButtons.tsx
    DashboardHeader.tsx
    JsonViewer.tsx
    StatsChart.tsx

  statistics/
    aggregator/
      statisticsAggregator.ts
      statisticsAggregator.test.ts

    models/
      types.ts

    repository/
      httpStatsRepository.ts
      localStatsRepository.ts
      statsRepository.ts

    service/
      statisticsService.ts

  App.css
  App.tsx
  index.css
  main.tsx
```

---

## Installation

Clone or download the project, then install dependencies:

```bash
npm install
```

---

## Run Development Server

```bash
npm run dev
```

Then open the URL shown in the terminal, usually:

```text
http://localhost:5173
```

---

## Run Tests

```bash
npm test
```

This runs the unit tests using Vitest.

---

## Build for Production

```bash
npm run build
```

---

## Preview Production Build

```bash
npm run preview
```

---

## Data Source

The original task requires loading data from the provided URL:

```text
https://bitbucket.org/!api/2.0/snippets/tawkto/aA8zqE/4f62624a75da6d1b8dd7f70e53af8d36a1603910/files/webstats.json
```

The application uses `HttpStatsRepository` to fetch data from this URL.

---

## Fallback Data Source

If the Bitbucket URL is unavailable, returns Bad Gateway, or is blocked by the environment, the app can be configured to use a local JSON file instead.

Place the local file here:

```text
public/webstats.json
```

Then create or use a local repository implementation:

```ts
import type { WebStat } from "../models/types"
import type { StatsRepository } from "./statsRepository"

export class LocalStatsRepository implements StatsRepository {
  async getStats(): Promise<WebStat[]> {
    const response = await fetch("/webstats.json")

    if (!response.ok) {
      throw new Error(`Failed to load local stats. Status: ${response.status}`)
    }

    return response.json()
  }
}
```

Then in `App.tsx`, switch from:

```ts
new HttpStatsRepository()
```

to:

```ts
new LocalStatsRepository()
```

Example:

```ts
const statisticsService = new StatisticsService(
  new LocalStatsRepository(),
  new StatisticsAggregator()
)
```

This keeps the business logic unchanged because the service depends on the `StatsRepository` abstraction.

---

## Core Requirement Mapping

### 1. Data must be loaded from the provided URL

Handled by:

```text
HttpStatsRepository
```

The repository is responsible for fetching raw statistics from the Bitbucket JSON URL.

---

### 2. Date filtering must be optional

Handled by:

```text
StatisticsAggregator
```

The aggregation method accepts optional date parameters:

```ts
aggregate(stats, startDate?, endDate?)
```

If no dates are provided, all records are included.

---

### 3. Partial date filtering must be supported

Handled by:

```text
StatisticsAggregator
```

The date filtering logic supports:

```text
startDate only
endDate only
startDate + endDate
no dates
```

This means calling:

```ts
processStatistics(new Date("2019-04-05"))
```

will include records from 5 April 2019 onward.

---

### 4. Output must be a JSON array of objects

The service returns:

```ts
WebsiteSummary[]
```

Each item contains:

```ts
{
  websiteId: string,
  chats: number,
  missedChats: number
}
```

---

### 5. Lodash / Underscore must not be used

The application uses native TypeScript and JavaScript features only, mainly:

```ts
Map
for...of
Array.from
```

---

## Complexity

The aggregation runs in linear time:

```text
Time Complexity: O(n)
```

Where `n` is the number of raw statistics records.

The space complexity is:

```text
Space Complexity: O(k)
```

Where `k` is the number of unique website IDs.

This is achieved by using a `Map` to store one summary per website ID.

---

## SOLID Principles Applied

### Single Responsibility Principle

Each module has one clear responsibility:

```text
HttpStatsRepository     -> loads remote data
LocalStatsRepository    -> loads local fallback data
StatisticsAggregator    -> filters and aggregates statistics
StatisticsService       -> coordinates repository and aggregator
React components        -> render UI only
```

---

### Open/Closed Principle

The application can be extended with new data sources without modifying the aggregation logic.

For example:

```text
HttpStatsRepository
LocalStatsRepository
MockStatsRepository
```

can all implement the same `StatsRepository` interface.

---

### Liskov Substitution Principle

Any implementation of `StatsRepository` can be used by `StatisticsService` as long as it provides:

```ts
getStats(): Promise<WebStat[]>
```

---

### Interface Segregation Principle

The repository interface is small and focused:

```ts
export interface StatsRepository {
  getStats(): Promise<WebStat[]>
}
```

No class is forced to depend on unused methods.

---

### Dependency Inversion Principle

`StatisticsService` depends on the `StatsRepository` abstraction instead of directly depending on `fetch()` or a specific URL.

This makes the application easier to test, extend, and maintain.

---

## UI Features

The application includes buttons for:

```text
Load All Stats
Load 5 Apr - 12 Apr 2019
View Chats Chart
View Missed Chats Chart
```

The JSON output is hidden when chart mode is active, giving the app a cleaner dashboard-style experience.

---

## Unit Tests

Unit tests cover:

* Aggregation by website ID
* Total chats calculation
* Total missed chats calculation
* Full date range filtering
* Start date only filtering
* End date only filtering

Run tests with:

```bash
npm test
```

---

## Notes

The dataset used in the task contains records from:

```text
2019-04-01
to
2019-04-14
```

JavaScript month indexes are zero-based. Therefore:

```ts
new Date(2019, 3, 5)
```

means:

```text
5 April 2019
```

because April is month index `3`.

---

## Summary

This solution satisfies the task requirements while also demonstrating:

* Clean architecture
* SOLID principles
* TypeScript typing
* Linear aggregation
* Optional and partial filtering
* UI visualization
* Unit testing
* Fallback data source support

## Application Demo

![Tawk.to Web Statistics Dashboard](assets/demoGif.gif)