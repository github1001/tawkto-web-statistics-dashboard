type ActionButtonsProps = {
  onLoadAllStats: () => void
  onLoadFilteredStats: () => void
  onShowChatsChart: () => void
  onShowMissedChatsChart: () => void
}

// Static control panel: render work is O(1) and extra space is O(1).
export function ActionButtons({
  onLoadAllStats,
  onLoadFilteredStats,
  onShowChatsChart,
  onShowMissedChatsChart,
}: ActionButtonsProps) {
  return (
    <div className="button-group">
      <button className="action-button" onClick={onLoadAllStats}>
        Load All Stats
      </button>

      <button className="action-button" onClick={onLoadFilteredStats}>
        Load 5 Apr - 12 Apr 2019
      </button>

      <button className="action-button" onClick={onShowChatsChart}>
        View Chats Chart
      </button>

      <button className="action-button" onClick={onShowMissedChatsChart}>
        View Missed Chats Chart
      </button>
    </div>
  )
}