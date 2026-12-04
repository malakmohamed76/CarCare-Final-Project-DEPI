import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import ProviderRequestsList from "../components/ProviderRequestsList"
import {
    GREEN_PRIMARY,
    BAR_LIGHT,
    PROVIDER_MENU_ITEMS,
    INITIAL_PROVIDER_REQUESTS,
    useTransientMessage
} from "../components/workspaceConstants"

function ProviderOverviewPage() {
    const profile = useContext(profileContext)
    const navigate = useNavigate()

    const [activeTab, setActiveTab] = useState("overview")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useTransientMessage()
    const [selectedDayIndex, setSelectedDayIndex] = useState(3)
    const [requests, setRequests] = useState(INITIAL_PROVIDER_REQUESTS)

    const weeklyEarnings = [
        { day: "M", label: "Mon", amount: 292, heightPct: 54 },
        { day: "T", label: "Tue", amount: 459, heightPct: 85 },
        { day: "W", label: "Wed", amount: 389, heightPct: 72 },
        { day: "T", label: "Thu", amount: 540, heightPct: 100 },
        { day: "F", label: "Fri", amount: 421, heightPct: 78 },
        { day: "S", label: "Sat", amount: 507, heightPct: 94 },
        { day: "S", label: "Sun", amount: 232, heightPct: 43 }
    ]

    const todaysSchedule = [
        { time: "9:00 AM", service: "Oil change", customer: "Sarah Mitchell · Honda Civic" },
        { time: "11:00 AM", service: "Brake inspection", customer: "James Carter · Ford F-150" },
        { time: "2:30 PM", service: "Vehicle inspection", customer: "Mia Thompson · Subaru Outback" }
    ]

    function handleQuickManage(reqItem) {
        const nextStatusMap = {
            Pending: "Confirmed",
            Confirmed: "In progress",
            "In progress": "Completed",
            Completed: "Completed"
        }
        setRequests((prev) =>
            prev.map((item) =>
                item.id === reqItem.id
                    ? { ...item, status: nextStatusMap[item.status] || "Confirmed" }
                    : item
            )
        )
        setStatusMessage(`Updated ${reqItem.code} (${reqItem.customerName})`)
    }

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <TopNavbar
                workspaceTitle="Provider workspace"
                userName="AutoPro Care"
                avatarUrl={profile.avatarUrl}
                onNotificationClick={() => { setStatusMessage("Notifications checked") }}
                onLogoClick={() => { setActiveTab("overview") }}
                onToggleSidebar={() => { setShowMobileSidebar(!showMobileSidebar) }}
                mobilePillNav={true}
            />

            <div className="d-flex flex-column flex-lg-row flex-grow-1">
                <Sidebar
                    sectionTitle="PROVIDER WORKSPACE"
                    menuItems={PROVIDER_MENU_ITEMS}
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
                            <h1 className="h2 fw-bold text-dark mb-1">Let&apos;s keep Austin moving.</h1>
                            <p className="text-muted small mb-0">
                                Welcome back, AutoPro Care. Here&apos;s your business at a glance.
                            </p>
                        </div>

                        <div className="col-12 col-md-auto d-grid d-md-block">
                            <button
                                type="button"
                                className="btn text-white px-3 py-2 fw-semibold rounded-3 text-start text-md-center"
                                style={{ backgroundColor: GREEN_PRIMARY }}
                                onClick={() => { navigate("/service-requests") }}
                            >
                                View requests
                            </button>
                        </div>
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    <div className="row g-3 mb-4">
                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Revenue this month</div>
                                <div className="h2 fw-bold text-dark mb-2">$12,480</div>
                                <div className="small fw-medium" style={{ color: GREEN_PRIMARY }}>
                                    +18.4% vs October
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Completed services</div>
                                <div className="h2 fw-bold text-dark mb-2">48</div>
                                <div className="small fw-medium" style={{ color: GREEN_PRIMARY }}>
                                    +12% vs last month
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Pending requests</div>
                                <div className="h2 fw-bold text-dark mb-2">06</div>
                                <div className="small text-warning-emphasis fw-medium">
                                    3 need your attention
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Customer rating</div>
                                <div className="h2 fw-bold text-dark mb-2">4.9</div>
                                <div className="small text-muted">From 142 reviews</div>
                            </div>
                        </div>
                    </div>

                    <div className="row g-4 align-items-start mb-4">
                        <div className="col-12 col-xl-6">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white d-flex flex-column justify-content-between">
                                <div>
                                    <h2 className="h5 fw-bold text-dark mb-1">Earnings overview</h2>
                                    <div className="d-flex flex-wrap align-items-center gap-2 small mb-4">
                                        <span className="fw-semibold" style={{ color: GREEN_PRIMARY }}>$2,840 this week</span>
                                        <span className="fw-semibold" style={{ color: GREEN_PRIMARY }}>
                                            ↑ 18.2% vs. last week
                                        </span>
                                    </div>
                                </div>

                                <div
                                    className="d-flex align-items-end justify-content-between gap-2 gap-sm-3 pt-2"
                                    style={{ height: "180px" }}
                                >
                                    {weeklyEarnings.map((bar, idx) => {
                                        const isSelected = idx === selectedDayIndex
                                        return (
                                            <button
                                                key={`${bar.label}-${idx}`}
                                                type="button"
                                                onClick={() => { setSelectedDayIndex(idx) }}
                                                className="btn p-0 border-0 bg-transparent d-flex flex-column align-items-center justify-content-end flex-grow-1 h-100"
                                                title={`${bar.label}: $${bar.amount}`}
                                            >
                                                <div
                                                    className="w-100 rounded-top-3"
                                                    style={{
                                                        height: `${bar.heightPct}%`,
                                                    maxWidth: "52px",
                                                        backgroundColor: isSelected ? GREEN_PRIMARY : BAR_LIGHT,
                                                        transition: "background-color 0.2s ease"
                                                    }}
                                                />
                                                <span
                                                    className={`mt-2 ${isSelected ? "fw-bold text-dark" : "text-muted"}`}
                                                    style={{ fontSize: "11px" }}
                                                >
                                                    {bar.day}
                                                </span>
                                            </button>
                                        )
                                    })}
                                </div>

                                <div className="text-muted mt-3" style={{ fontSize: "11px" }}>
                                    Nov 9 – 15, 2026 · Revenue in USD
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-xl-6">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white d-flex flex-column justify-content-between">
                                <div>
                                    <h2 className="h5 fw-bold text-dark mb-1">Today&apos;s schedule</h2>
                                    <div className="text-muted small mb-3">Wednesday, November 11</div>

                                    <div className="d-flex flex-column gap-2">
                                        {todaysSchedule.map((slot) => (
                                            <div
                                                key={slot.time}
                                                className="bg-light rounded-3 p-3 border-0"
                                            >
                                                <div
                                                    className="fw-semibold"
                                                    style={{ fontSize: "11px", color: GREEN_PRIMARY }}
                                                >
                                                    {slot.time}
                                                </div>
                                                <div className="fw-bold text-dark small">{slot.service}</div>
                                                <div className="text-muted" style={{ fontSize: "12px" }}>
                                                    {slot.customer}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-3 pt-2 d-grid d-md-block">
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary btn-sm bg-white px-3 py-2 fw-semibold rounded-3 text-dark text-start"
                                        onClick={() => { navigate("/service-requests") }}
                                    >
                                        Manage schedule →
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card border rounded-4 p-3 p-md-4 bg-white">
                        <h2 className="h5 fw-bold text-dark mb-3">Recent requests</h2>
                        <ProviderRequestsList items={requests} onManage={handleQuickManage} />
                    </div>
                </main>
            </div>
        </div>
    )
}

export default ProviderOverviewPage
