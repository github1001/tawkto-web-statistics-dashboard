import parrotLogo from "../assets/parrot.png"

// Static header: render work is O(1) and extra space is O(1).
export function DashboardHeader() {
  return (
    <div className="title-container">
      <img src={parrotLogo} alt="Tawk.to Logo" className="title-icon" />

      <h1 className="title">TawkTo Web Statistics Dashboard</h1>
    </div>
  )
}