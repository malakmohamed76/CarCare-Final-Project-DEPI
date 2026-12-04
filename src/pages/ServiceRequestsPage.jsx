import { useEffect, useState, useContext } from "react"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import ProviderRequestsList from "../components/ProviderRequestsList"
import { getBookings, updateBooking } from "../services/api"
import {
    GREEN_PRIMARY,
    GREEN_SOFT_BG,
    GREEN_SOFT_BORDER,
    PROVIDER_MENU_ITEMS,
    INITIAL_PROVIDER_REQUESTS,
    useTransientMessage
} from "../components/workspaceConstants"

function ServiceRequestsPage() {
    const profile = useContext(profileContext)

    const [activeTab, setActiveTab] = useState("requests")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useTransientMessage()

    const [requests, setRequests] = useState(INITIAL_PROVIDER_REQUESTS)
    const [activeFilter, setActiveFilter] = useState("all")
    const [searchQuery, setSearchQuery] = useState("")
    const [dateFilter, setDateFilter] = useState("This week")

    useEffect(() => {
        async function loadRequests() {
            const data = await getBookings()
            if (Array.isArray(data) && data.length > 0) {
                setRequests(data.map((bk, idx) => ({
                    id: bk.id || idx + 1,
                    code: bk.booking_code || `#CC-${1000 + idx}`,
                    customerName: bk.customer_name || "Customer",
                    vehicle: bk.vehicle || "Vehicle",
                    service: bk.service_name || "Service",
                    appointment: `${bk.date || "Upcoming"} · ${bk.time || "10:00 AM"}`,
                    dateBucket: "This week",
                    price: typeof bk.total_price === "number" ? `$${bk.total_price}` : (bk.total_price || "$79"),
                    status: bk.status || "Pending"
                })))
            }
        }
        loadRequests()
    }, [])

    const filterTabs = [
        { key: "all", label: "All requests" },
        { key: "Pending", label: "Pending (6)" },
        { key: "Confirmed", label: "Confirmed (4)" },
        { key: "In progress", label: "In progress (2)" },
        { key: "Completed", label: "Completed" }
    ]

    function handleManageRequest(reqItem) {
        const nextStatusMap = {
            Pending: "Confirmed",
            Confirmed: "In progress",
            "In progress": "Completed",
            Completed: "Completed"
        }
        const nextStatus = nextStatusMap[reqItem.status] || "Confirmed"
        const updated = requests.map((item) => {
            if (item.id === reqItem.id) {
                setStatusMessage(`Request ${item.code} (${item.customerName}) → ${nextStatus}`)
                return { ...item, status: nextStatus }
            }
            return item
        })
        setRequests(updated)
        updateBooking(reqItem.id, { status: nextStatus }).catch((err) => {
            console.warn("Request updated locally (Xano sync skipped):", err?.message || err)
        })
    }

    const filteredRequests = requests.filter((item) => {
        const query = searchQuery.trim().toLowerCase()
        const matchesSearch =
            query === "" ||
            item.code.toLowerCase().includes(query) ||
            item.customerName.toLowerCase().includes(query) ||
            item.vehicle.toLowerCase().includes(query) ||
            item.service.toLowerCase().includes(query)

        const matchesStatus = activeFilter === "all" || item.status === activeFilter
        const matchesDate = dateFilter === "This week" || dateFilter === "All dates" || item.dateBucket === dateFilter

        return matchesSearch && matchesStatus && matchesDate
    })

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
                            <h1 className="h2 fw-bold text-dark mb-1">Service requests</h1>
                            <p className="text-muted small mb-0">
                                Great service starts with a quick response.
                            </p>
                        </div>

                        <div className="col-12 col-md-auto d-grid d-md-block">
                            <button
                                type="button"
                                className="btn text-white px-3 py-2 fw-semibold rounded-3 text-start text-md-center"
                                style={{ backgroundColor: GREEN_PRIMARY }}
                                onClick={() => { setStatusMessage("Public profile preview opened for AutoPro Care") }}
                            >
                                View public profile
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
                                <div className="small text-secondary mb-2">Pending requests</div>
                                <div className="h2 fw-bold text-dark mb-2">06</div>
                                <div className="small fw-medium" style={{ color: GREEN_PRIMARY }}>
                                    Reply within 2 hours
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Confirmed today</div>
                                <div className="h2 fw-bold text-dark mb-2">04</div>
                                <div className="small text-muted">Your next customers</div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">In progress</div>
                                <div className="h2 fw-bold text-dark mb-2">02</div>
                                <div className="small text-muted">Currently at the workshop</div>
                            </div>
                        </div>

                        <div className="col-12 col-sm-6 col-xl-3">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                                <div className="small text-secondary mb-2">Completed this month</div>
                                <div className="h2 fw-bold text-dark mb-2">48</div>
                                <div className="small fw-medium" style={{ color: GREEN_PRIMARY }}>
                                    Keep up the great work
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="d-flex flex-column flex-md-row flex-wrap gap-2 mb-4">
                        {filterTabs.map((tab) => {
                            const isActive = activeFilter === tab.key
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    className={`btn btn-sm px-3 py-2 rounded-3 fw-semibold text-start text-md-center ${
                                        isActive ? "text-white" : "bg-white text-dark border"
                                    }`}
                                    style={isActive ? { backgroundColor: GREEN_PRIMARY } : undefined}
                                    onClick={() => { setActiveFilter(tab.key) }}
                                >
                                    {tab.label}
                                </button>
                            )
                        })}
                    </div>

                    <div className="row g-3 mb-4">
                        <div className="col-12 col-md-7">
                            <label htmlFor="providerSearch" className="form-label small fw-medium text-dark">
                                Search
                            </label>
                            <input
                                id="providerSearch"
                                type="text"
                                className="form-control bg-white rounded-3 py-2"
                                placeholder="Booking ID, customer or vehicle"
                                value={searchQuery}
                                onChange={(e) => { setSearchQuery(e.target.value) }}
                            />
                        </div>

                        <div className="col-12 col-md-5">
                            <label htmlFor="providerDateFilter" className="form-label small fw-medium text-dark">
                                Appointment date
                            </label>
                            <select
                                id="providerDateFilter"
                                className="form-select bg-white rounded-3 py-2"
                                value={dateFilter}
                                onChange={(e) => { setDateFilter(e.target.value) }}
                            >
                                <option value="This week">This week</option>
                                <option value="Today">Today</option>
                                <option value="All dates">All dates</option>
                            </select>
                        </div>
                    </div>

                    <div className="card border rounded-4 p-3 p-md-4 bg-white mb-4">
                        <h2 className="h5 fw-bold text-dark mb-3">All service requests</h2>
                        <ProviderRequestsList items={filteredRequests} onManage={handleManageRequest} />
                    </div>

                    <div
                        className="rounded-4 p-3 p-md-4"
                        style={{
                            backgroundColor: GREEN_SOFT_BG,
                            border: `1px solid ${GREEN_SOFT_BORDER}`
                        }}
                    >
                        <div className="fw-bold text-dark small mb-1">
                            A quick response makes a great first impression.
                        </div>
                        <div className="text-secondary small mb-0">
                            Review each request to accept, decline, or update the service status.
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default ServiceRequestsPage
