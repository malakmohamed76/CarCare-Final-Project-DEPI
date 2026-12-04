import { useState, useContext } from "react"
import { Star } from "lucide-react"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import {
    GREEN_PRIMARY,
    GREEN_SOFT_BG,
    GREEN_SOFT_BORDER,
    BAR_LIGHT,
    ADMIN_MENU_ITEMS,
    useTransientMessage
} from "../components/workspaceConstants"

function ReportsStatisticsPage() {
    const profile = useContext(profileContext)

    const [activeTab, setActiveTab] = useState("reports")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useTransientMessage()

    const [reportingPeriod, setReportingPeriod] = useState("November 1 – 30, 2026")
    const [compareWith, setCompareWith] = useState("Previous month")
    const [location, setLocation] = useState("All locations")
    const [selectedMonthIdx, setSelectedMonthIdx] = useState(5)

    const monthlyRevenue = [
        { month: "Jun", amount: "$96,400", heightPct: 50 },
        { month: "Jul", amount: "$104,200", heightPct: 56 },
        { month: "Aug", amount: "$112,800", heightPct: 64 },
        { month: "Sep", amount: "$121,500", heightPct: 72 },
        { month: "Oct", amount: "$131,980", heightPct: 80 },
        { month: "Nov", amount: "$148,620", heightPct: 92 }
    ]

    const categoryBreakdown = [
        { name: "Maintenance", percent: 42, count: 774 },
        { name: "Detailing", percent: 24, count: 442 },
        { name: "Repairs", percent: 18, count: 332 },
        { name: "Tires & wheels", percent: 10, count: 184 },
        { name: "Other services", percent: 6, count: 110 }
    ]

    const topProviders = [
        { name: "AutoPro Care", bookings: "148 bookings", revenue: "$12,480", rating: "4.9" },
        { name: "Precision Garage", bookings: "132 bookings", revenue: "$11,620", rating: "4.8" },
        { name: "Greenline Auto", bookings: "118 bookings", revenue: "$10,240", rating: "4.8" },
        { name: "Urban Auto Lab", bookings: "98 bookings", revenue: "$8,920", rating: "4.7" }
    ]

    const activeMonth = monthlyRevenue[selectedMonthIdx]

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <TopNavbar
                workspaceTitle="Admin workspace"
                userName="Sam Wilson"
                avatarUrl={profile.avatarUrl}
                onNotificationClick={() => { setStatusMessage("Notifications checked") }}
                onLogoClick={() => { setActiveTab("overview") }}
                onToggleSidebar={() => { setShowMobileSidebar(!showMobileSidebar) }}
                mobilePillNav={true}
            />

            <div className="d-flex flex-column flex-lg-row flex-grow-1">
                <Sidebar
                    sectionTitle="ADMIN WORKSPACE"
                    menuItems={ADMIN_MENU_ITEMS}
                    activeTab={activeTab}
                    changeTab={setActiveTab}
                    onLogout={() => { setStatusMessage("Logged out") }}
                    onHelpClick={() => { setStatusMessage("Help center opened") }}
                    showMobileSidebar={showMobileSidebar}
                    closeMobileSidebar={() => { setShowMobileSidebar(false) }}
                    mobilePillNav={true}
                />

                <main className="flex-grow-1 p-3 p-sm-4 p-lg-5">
                    <div className="row g-3 align-items-start justify-content-between mb-4">
                        <div className="col-12 col-md">
                            <h1 className="h2 fw-bold text-dark mb-1">Reports &amp; statistics</h1>
                            <p className="text-muted small mb-0">
                                Understand your platform. Make your next move with confidence.
                            </p>
                        </div>

                        <div className="col-12 col-md-auto d-grid d-md-block">
                            <button
                                type="button"
                                className="btn text-white px-3 py-2 fw-semibold rounded-3 text-start text-md-center"
                                style={{ backgroundColor: GREEN_PRIMARY }}
                                onClick={() => {
                                    setStatusMessage(`Exported report for ${reportingPeriod} (${location})`)
                                }}
                            >
                                Export report
                            </button>
                        </div>
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    <div className="row g-3 mb-4">
                        <div className="col-12 col-md-4">
                            <label htmlFor="reportingPeriod" className="form-label small fw-medium text-dark">
                                Reporting period
                            </label>
                            <select
                                id="reportingPeriod"
                                className="form-select bg-white rounded-3 py-2"
                                value={reportingPeriod}
                                onChange={(e) => { setReportingPeriod(e.target.value) }}
                            >
                                <option value="November 1 – 30, 2026">November 1 – 30, 2026</option>
                                <option value="October 1 – 31, 2026">October 1 – 31, 2026</option>
                                <option value="Q4 2026">Q4 2026</option>
                            </select>
                        </div>

                        <div className="col-12 col-md-4">
                            <label htmlFor="compareWith" className="form-label small fw-medium text-dark">
                                Compare with
                            </label>
                            <select
                                id="compareWith"
                                className="form-select bg-white rounded-3 py-2"
                                value={compareWith}
                                onChange={(e) => { setCompareWith(e.target.value) }}
                            >
                                <option value="Previous month">Previous month</option>
                                <option value="Same period last year">Same period last year</option>
                            </select>
                        </div>

                        <div className="col-12 col-md-4">
                            <label htmlFor="reportLocation" className="form-label small fw-medium text-dark">
                                Location
                            </label>
                            <select
                                id="reportLocation"
                                className="form-select bg-white rounded-3 py-2"
                                value={location}
                                onChange={(e) => { setLocation(e.target.value) }}
                            >
                                <option value="All locations">All locations</option>
                                <option value="Austin, TX">Austin, TX</option>
                                <option value="Dallas, TX">Dallas, TX</option>
                                <option value="Houston, TX">Houston, TX</option>
                            </select>
                        </div>
                    </div>

                    <div className="row g-3 mb-4">
                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Gross booking value</div>
                                <div className="h2 fw-bold text-dark mb-2">$148,620</div>
                                <div className="small fw-medium" style={{ color: GREEN_PRIMARY }}>
                                    ↑ 12.6% vs October
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Total bookings</div>
                                <div className="h2 fw-bold text-dark mb-2">1,842</div>
                                <div className="small fw-medium" style={{ color: GREEN_PRIMARY }}>
                                    ↑ 9.4% vs October
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Average booking value</div>
                                <div className="h2 fw-bold text-dark mb-2">$80.68</div>
                                <div className="small fw-medium" style={{ color: GREEN_PRIMARY }}>
                                    ↑ 2.8% vs October
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Returning customers</div>
                                <div className="h2 fw-bold text-dark mb-2">38%</div>
                                <div className="small fw-medium" style={{ color: GREEN_PRIMARY }}>
                                    ↑ 4.2 percentage points
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row g-4 mb-4">
                        <div className="col-12 col-xl-7">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100 d-flex flex-column justify-content-between">
                                <div>
                                    <h2 className="h5 fw-bold text-dark mb-1">Gross booking value</h2>
                                    <div className="d-flex flex-wrap align-items-center gap-2 small mb-4">
                                        <span className="fw-semibold text-dark">{activeMonth.amount}</span>
                                        <span className="fw-semibold" style={{ color: GREEN_PRIMARY }}>
                                            ↑ 12.6% vs October
                                        </span>
                                    </div>
                                </div>

                                <div
                                    className="d-flex align-items-end justify-content-between gap-2 gap-sm-3 pt-2"
                                    style={{ height: "190px" }}
                                >
                                    {monthlyRevenue.map((item, idx) => {
                                        const isSelected = idx === selectedMonthIdx
                                        return (
                                            <button
                                                key={item.month}
                                                type="button"
                                                onClick={() => { setSelectedMonthIdx(idx) }}
                                                className="btn p-0 border-0 bg-transparent d-flex flex-column align-items-center justify-content-end flex-grow-1 h-100"
                                                title={`${item.month}: ${item.amount}`}
                                            >
                                                <div
                                                    className="w-100 rounded-top-3"
                                                    style={{
                                                        height: `${item.heightPct}%`,
                                                        maxWidth: "56px",
                                                        backgroundColor: isSelected ? GREEN_PRIMARY : BAR_LIGHT,
                                                        transition: "background-color 0.2s ease"
                                                    }}
                                                />
                                                <span
                                                    className={`mt-2 ${isSelected ? "fw-bold text-dark" : "text-muted"}`}
                                                    style={{ fontSize: "11px" }}
                                                >
                                                    {item.month}
                                                </span>
                                            </button>
                                        )
                                    })}
                                </div>

                                <div className="text-muted mt-3" style={{ fontSize: "11px" }}>
                                    USD, thousands · June – November 2026
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-xl-5">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <h2 className="h5 fw-bold text-dark mb-4">Bookings by category</h2>

                                <div className="d-flex flex-column gap-3">
                                    {categoryBreakdown.map((cat) => (
                                        <div key={cat.name}>
                                            <div className="d-flex justify-content-between align-items-center small mb-1">
                                                <span className="fw-medium text-dark">{cat.name}</span>
                                                <span className="text-muted">
                                                    {cat.percent}% · {cat.count}
                                                </span>
                                            </div>
                                            <div
                                                className="progress rounded-pill"
                                                style={{ height: "8px", backgroundColor: "#edf2ef" }}
                                            >
                                                <div
                                                    className="progress-bar rounded-pill"
                                                    role="progressbar"
                                                    style={{
                                                        width: `${cat.percent}%`,
                                                        backgroundColor: GREEN_PRIMARY
                                                    }}
                                                    aria-valuenow={cat.percent}
                                                    aria-valuemin="0"
                                                    aria-valuemax="100"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card border rounded-4 p-3 p-md-4 bg-white mb-4">
                        <h2 className="h5 fw-bold text-dark mb-3">Top performing providers</h2>

                        <div className="d-md-none">
                            {topProviders.map((prov, idx) => (
                                <div
                                    key={prov.name}
                                    className={`py-3 ${idx < topProviders.length - 1 ? "border-bottom" : ""}`}
                                >
                                    <div className="fw-bold text-dark small mb-1">{prov.name}</div>
                                    <div className="text-muted small mb-1">{prov.bookings}</div>
                                    <div className="fw-bold text-dark small mb-1">{prov.revenue}</div>
                                    <div className="mb-3">
                                        <span className="d-inline-flex align-items-center gap-1 fw-semibold text-dark small">
                                            <Star size={14} fill="#f59e0b" color="#f59e0b" />
                                            {prov.rating}
                                        </span>
                                    </div>
                                    <div className="d-grid">
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary btn-sm bg-white px-3 py-2 fw-semibold rounded-3 text-dark text-start"
                                            onClick={() => { setStatusMessage(`Viewing provider: ${prov.name}`) }}
                                        >
                                            View provider
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="table-responsive d-none d-md-block">
                            <table className="table align-middle mb-0">
                                <tbody>
                                    {topProviders.map((prov) => (
                                        <tr key={prov.name} className="small">
                                            <td className="py-3 fw-bold text-dark text-nowrap">{prov.name}</td>
                                            <td className="py-3 text-secondary text-nowrap">{prov.bookings}</td>
                                            <td className="py-3 fw-semibold text-dark text-nowrap">{prov.revenue}</td>
                                            <td className="py-3 text-nowrap">
                                                <span className="d-inline-flex align-items-center gap-1 fw-semibold text-dark">
                                                    <Star size={14} fill="#f59e0b" color="#f59e0b" />
                                                    {prov.rating}
                                                </span>
                                            </td>
                                            <td className="py-3 text-end text-nowrap">
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-secondary btn-sm bg-white px-3 py-2 fw-semibold rounded-3 text-dark"
                                                    onClick={() => { setStatusMessage(`Viewing provider: ${prov.name}`) }}
                                                >
                                                    View provider
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div
                        className="rounded-4 p-3 p-md-4 mb-3"
                        style={{
                            backgroundColor: GREEN_SOFT_BG,
                            border: `1px solid ${GREEN_SOFT_BORDER}`
                        }}
                    >
                        <div className="fw-bold text-dark small mb-1">
                            Maintenance is your strongest growth driver.
                        </div>
                        <div className="text-secondary small mb-0">
                            774 maintenance bookings account for 42% of all bookings. Prioritize partner availability as returning-customer demand grows.
                        </div>
                    </div>

                    <div className="text-muted" style={{ fontSize: "12px" }}>
                        Updated November 10, 2026 at 9:30 AM · Central standard time
                    </div>
                </main>
            </div>
        </div>
    )
}

export default ReportsStatisticsPage
