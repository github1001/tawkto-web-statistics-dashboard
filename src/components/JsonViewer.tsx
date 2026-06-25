import type { WebsiteSummary } from "../statistics/models/types"

type JsonViewerProps = {
  results: WebsiteSummary[]
  visible: boolean
}

// JSON serialization is O(n) time and O(n) space in the size of results when visible; otherwise the component returns O(1).
export function JsonViewer({ results, visible }: JsonViewerProps) {
  if (!visible) {
    return null
  }

  return (
    <div className="json-container">
      <pre>{JSON.stringify(results, null, 2)}</pre>
    </div>
  )
}