import { useState, useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import { getServices } from "../services/api"

const initialPlatformServices = [
    {
        id: 1,
        name: "Synthetic oil change",
        provider: "AutoPro Care",
        category: "Maintenance",
        price: "$79",
        status: "Active",
    },
    {
        id: 2,
        name: "Premium detailing",
        provider: "Greenline Auto",
        category: "Detailing",
        price: "$149",
        status: "Active",
    },
    {
        id: 3,
        name: "Brake inspection",
        provider: "AutoPro Care",
        category: "Repair",
        price: "$99",
        status: "Pending",
    },
    {
        id: 4,
        name: "Wheel alignment",
        provider: "Precision Garage",
        category: "Tire & wheels",
        price: "$89",
        status: "Pending",
    },
    {
        id: 5,
        name: "AC recharge",
        provider: "Urban Auto Lab",
        category: "AC and Heater",
        price: "$119",
        status: "Inactive",
    },
    {
        id: 6,
        name: "Engine diagnostics",
        provider: "AutoPro Care",
        category: "Diagnostics",
        price: "$69",
        status: "Draft",
    }
]

function ServiceManagementPage() {
    const profile = useContext(profileContext)
    const navigate = useNavigate()

    const adminMenuItems = [
        { key: "overview", label: "Overview" },
        { key: "users", label: "Users" },
        { key: "providers", label: "Service providers" },
        { key: "services", label: "Services" },
        { key: "categories", label: "Categories" },
        { key: "bookings", label: "Bookings" },
        { key: "reviews", label: "Reviews" },
        { key: "reports", label: "Reports & statistics" },
        { key: "profile", label: "Profile & settings" }
    ]

    const [activeTab, setActiveTab] = useState("services")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useState("")

    const [services, setServices] = useState(initialPlatformServices)
    const [searchQuery, setSearchQuery] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("all")
    const [statusFilter, setStatusFilter] = useState("all")
    const [currentPage, setCurrentPage] = useState(1)
    const servicesPerPage = 6

    useEffect(() => {
        if (statusMessage !== "") {
            const timer = setTimeout(() => { setStatusMessage("") }, 3000)
            return () => clearTimeout(timer)
        }
    }, [statusMessage])

    useEffect(() => {
        async function loadServices() {
            const data = await getServices()
            if (data && Array.isArray(data) && data.length > 0) {
                const formatted = data.map((s, idx) => ({
                    id: s.id || idx + 1,
                    name: s.name || "Service",
                    provider: "AutoPro Care",
                    category: s.category || "Maintenance",
                    price: typeof s.price === "number" ? `$${s.price}` : (s.price || "$79"),
                    status: s.status || "Active"
                }))
                setServices(formatted)
            }
        }
        loadServices()
    }, [])

    const filteredServices = services.filter((svc) => {
        const matchesSearch =
            searchQuery.trim() === "" ||
            svc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            svc.provider.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory =
            categoryFilter === "all" || svc.category === categoryFilter
        const matchesStatus =
            statusFilter === "all" || svc.status === statusFilter
        return matchesSearch && matchesCategory && matchesStatus
    })

    const totalServices = services.length
    const activeCount = services.filter((s) => s.status === "Active").length
    const pendingCount = services.filter((s) => s.status === "Pending").length

    const totalPages = Math.ceil(filteredServices.length / servicesPerPage)
    const paginatedServices = filteredServices.slice(
        (currentPage - 1) * servicesPerPage,
        currentPage * servicesPerPage
    )

    function handleManageService(svc) {
        setStatusMessage(`Managing: ${svc.name} by ${svc.provider}`)
    }

    function handleAddNewService() {
        setStatusMessage("Opening new service form...")
    }

    function handleLogout() {
        setStatusMessage("Logged out")
    }

    function handleHelpClick() {
        setStatusMessage("Help center opened")
    }

    function getStatusBadgeClass(status) {
        if (status === "Active") return "badge bg-success-subtle text-success rounded-pill px-2 py-1"
        if (status === "Pending") return "badge bg-warning-subtle text-warning rounded-pill px-2 py-1"
        if (status === "Inactive") return "badge bg-danger-subtle text-danger rounded-pill px-2 py-1"
        if (status === "Draft") return "badge bg-secondary-subtle text-secondary rounded-pill px-2 py-1"
        return "badge bg-secondary-subtle text-secondary rounded-pill px-2 py-1"
    }

    const fullUserName = `${profile.firstName} ${profile.lastName}`.trim()

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <TopNavbar
                workspaceTitle="Admin workspace"
                userName={fullUserName}
                avatarUrl={profile.avatarUrl}
                onNotificationClick={() => { setStatusMessage("Notifications checked") }}
                onLogoClick={() => { navigate("/") }}
                onToggleSidebar={() => { setShowMobileSidebar(!showMobileSidebar) }}
            />

            <div className="d-flex flex-grow-1">
                <Sidebar
                    sectionTitle="ADMIN WORKSPACE"
                    menuItems={adminMenuItems}
                    activeTab={activeTab}
                    changeTab={(tab) => {
                        setActiveTab(tab)
                        if (tab === "bookings") navigate("/booking-management")
                        if (tab === "reviews") navigate("/reviews-management")
                        if (tab === "profile") navigate("/profile-settings")
                    }}
                    onLogout={handleLogout}
                    onHelpClick={handleHelpClick}
                    showMobileSidebar={showMobileSidebar}
                    closeMobileSidebar={() => { setShowMobileSidebar(false) }}
                />

                <main className="flex-grow-1 p-3 p-sm-4 p-lg-5">
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
                        <div>
                            <h1 className="h2 fw-bold mb-1">Service management</h1>
                            <p className="text-muted small mb-0">
                                Track every service on the platform, from first setup to ready to book.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn btn-success px-3 py-2 fw-semibold rounded-3"
                            onClick={() => { handleAddNewService() }}
                        >
                            + Add new service
                        </button>
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    {/* Stats Row */}
                    <div className="row g-3 mb-4">
                        <div className="col-12 col-md-4">
                            <div className="card border rounded-4 p-3 bg-white">
                                <div className="small text-muted mb-1">Total services</div>
                                <div className="h2 fw-bold text-dark mb-0">{totalServices}</div>
                                <div className="small text-success mt-1">Active and pending now</div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4">
                            <div className="card border rounded-4 p-3 bg-white">
                                <div className="small text-muted mb-1">Published services</div>
                                <div className="h2 fw-bold text-dark mb-0">{activeCount}</div>
                                <div className="small text-success mt-1">Visible to customers</div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4">
                            <div className="card border rounded-4 p-3 bg-white">
                                <div className="small text-muted mb-1">Pending review</div>
                                <div className="h2 fw-bold text-dark mb-0">{String(pendingCount).padStart(2, "0")}</div>
                                <div className="small text-warning mt-1">Need approval or info</div>
                            </div>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="row g-3 mb-4">
                        <div className="col-12 col-md-4">
                            <label htmlFor="searchSvc" className="form-label small fw-medium text-dark">
                                Search services
                            </label>
                            <input
                                id="searchSvc"
                                type="text"
                                className="form-control bg-white rounded-3 py-2"
                                placeholder="Service or provider name..."
                                value={searchQuery}
                                onChange={(e) => { setSearchQuery(e.target.value) }}
                            />
                        </div>
                        <div className="col-12 col-md-4">
                            <label htmlFor="catFilter" className="form-label small fw-medium text-dark">
                                Category
                            </label>
                            <select
                                id="catFilter"
                                className="form-select bg-white rounded-3 py-2"
                                value={categoryFilter}
                                onChange={(e) => { setCategoryFilter(e.target.value) }}
                            >
                                <option value="all">All categories</option>
                                <option value="Maintenance">Maintenance</option>
                                <option value="Detailing">Detailing</option>
                                <option value="Repair">Repair</option>
                                <option value="Tire & wheels">Tire & wheels</option>
                                <option value="AC and Heater">AC and Heater</option>
                                <option value="Diagnostics">Diagnostics</option>
                            </select>
                        </div>
                        <div className="col-12 col-md-4">
                            <label htmlFor="platformStatus" className="form-label small fw-medium text-dark">
                                Platform status
                            </label>
                            <select
                                id="platformStatus"
                                className="form-select bg-white rounded-3 py-2"
                                value={statusFilter}
                                onChange={(e) => { setStatusFilter(e.target.value) }}
                            >
                                <option value="all">All statuses</option>
                                <option value="Active">Active</option>
                                <option value="Pending">Pending</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Draft">Draft</option>
                            </select>
                        </div>
                    </div>

                    {/* Platform Services Header */}
                    <h2 className="h5 fw-bold text-dark mb-3">Platform services</h2>

                    {/* Services Table */}
                    <div className="card border rounded-4 bg-white mb-3">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead>
                                    <tr className="border-bottom">
                                        <th className="ps-4 py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Service</th>
                                        <th className="py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Provider</th>
                                        <th className="py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Category</th>
                                        <th className="py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Price</th>
                                        <th className="py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Status</th>
                                        <th className="pe-4 py-3 small fw-semibold text-muted text-uppercase text-end" style={{ fontSize: "11px" }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedServices.map((svc) => (
                                        <tr key={svc.id} className="border-bottom">
                                            <td className="ps-4 py-3 fw-medium text-dark">{svc.name}</td>
                                            <td className="py-3 text-muted small">{svc.provider}</td>
                                            <td className="py-3 text-muted small">{svc.category}</td>
                                            <td className="py-3 text-muted small">{svc.price}</td>
                                            <td className="py-3">
                                                <span className={getStatusBadgeClass(svc.status)}>
                                                    {svc.status}
                                                </span>
                                            </td>
                                            <td className="pe-4 py-3 text-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-link text-decoration-none text-muted small p-0"
                                                    onClick={() => { handleManageService(svc) }}
                                                >
                                                    Manage →
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {paginatedServices.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="text-center text-muted py-4">
                                                No services match your filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pagination */}
                    <div className="d-flex align-items-center justify-content-between small text-muted">
                        <span>Showing {paginatedServices.length} of {filteredServices.length} services</span>
                        {totalPages > 1 && (
                            <div className="d-flex align-items-center gap-2">
                                <button
                                    type="button"
                                    className="btn btn-link text-muted text-decoration-none p-0 small"
                                    disabled={currentPage === 1}
                                    onClick={() => { setCurrentPage(currentPage - 1) }}
                                >
                                    Previous
                                </button>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                                    <button
                                        key={pg}
                                        type="button"
                                        className={
                                            currentPage === pg
                                                ? "btn btn-success btn-sm rounded-circle fw-bold"
                                                : "btn btn-outline-secondary btn-sm rounded-circle"
                                        }
                                        style={{ width: "32px", height: "32px" }}
                                        onClick={() => { setCurrentPage(pg) }}
                                    >
                                        {pg}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    className="btn btn-link text-muted text-decoration-none p-0 small"
                                    disabled={currentPage === totalPages}
                                    onClick={() => { setCurrentPage(currentPage + 1) }}
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default ServiceManagementPage
