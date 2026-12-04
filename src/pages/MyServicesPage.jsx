import { useState, useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import { getServices, createService } from "../services/api"

const initialServices = [
    {
        id: 1,
        name: "Full synthetic oil change",
        category: "Maintenance",
        price: "$79",
        duration: "1 hr",
        status: "Active"
    },
    {
        id: 2,
        name: "Premium car detailing",
        category: "Detailing",
        price: "$149",
        duration: "3 hr",
        status: "Active"
    },
    {
        id: 3,
        name: "Brake inspection & service",
        category: "Repair",
        price: "$99",
        duration: "1.5 hr",
        status: "Active"
    },
    {
        id: 4,
        name: "Wheel alignment",
        category: "Tire & wheels",
        price: "$89",
        duration: "1 hr",
        status: "Active"
    },
    {
        id: 5,
        name: "AC diagnosis & recharge",
        category: "Comfort",
        price: "$119",
        duration: "1 hr",
        status: "Active"
    },
    {
        id: 6,
        name: "Engine diagnostics",
        category: "Diagnostics",
        price: "$69",
        duration: "1 hr",
        status: "Draft"
    }
]

function MyServicesPage() {
    const _profile = useContext(profileContext)
    const navigate = useNavigate()

    const providerMenuItems = [
        { key: "overview", label: "Overview" },
        { key: "myservices", label: "My services" },
        { key: "requests", label: "Service requests" },
        { key: "profile", label: "Provider profile" }
    ]

    const [activeTab, setActiveTab] = useState("myservices")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useState("")

    const [services, setServices] = useState(initialServices)
    const [searchQuery, setSearchQuery] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("all")
    const [statusFilter, setStatusFilter] = useState("all")

    const [showAddForm, setShowAddForm] = useState(false)
    const [newServiceName, setNewServiceName] = useState("")
    const [newServiceCategory, setNewServiceCategory] = useState("Maintenance")
    const [newServicePrice, setNewServicePrice] = useState("")
    const [newServiceDuration, setNewServiceDuration] = useState("")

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
                    category: s.category || "Maintenance",
                    price: typeof s.price === "number" ? `$${s.price}` : (s.price || "$0"),
                    duration: s.duration || "1 hr",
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
            svc.name.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory =
            categoryFilter === "all" || svc.category === categoryFilter
        const matchesStatus =
            statusFilter === "all" || svc.status === statusFilter
        return matchesSearch && matchesCategory && matchesStatus
    })

    const totalServices = services.length
    const activeCount = services.filter((s) => s.status === "Active").length
    const draftCount = services.filter((s) => s.status === "Draft").length

    function handleEditService(svc) {
        setStatusMessage(`Editing: ${svc.name}`)
    }

    async function handleAddService() {
        if (newServiceName.trim() === "") {
            setStatusMessage("Please enter a service name")
            return
        }
        const numericPrice = parseInt(newServicePrice.replace(/[^0-9]/g, ""), 10) || 50
        const newSvc = {
            id: Date.now(),
            name: newServiceName.trim(),
            category: newServiceCategory,
            price: `$${numericPrice}`,
            duration: newServiceDuration.trim() || "1 hr",
            status: "Active"
        }
        
        // Optimistic update
        setServices([...services, newSvc])
        setStatusMessage(`Adding: ${newSvc.name} to Xano...`)
        setNewServiceName("")
        setNewServicePrice("")
        setNewServiceDuration("")
        setShowAddForm(false)

        try {
            await createService({
                name: newSvc.name,
                category: newSvc.category,
                price: numericPrice,
                duration: newSvc.duration,
                status: "Active",
                image_url: ""
            })
            setStatusMessage(`Added ${newSvc.name} to Xano successfully!`)
        } catch (e) {
            console.error(e)
            setStatusMessage(`Saved locally (Xano sync: ${e.message || "error"})`)
        }
    }

    function handleLogout() {
        setStatusMessage("Logged out")
    }

    function handleHelpClick() {
        setStatusMessage("Help center opened")
    }

    const providerName = "AutoPro Care"

    function getStatusBadgeClass(status) {
        if (status === "Active") return "badge bg-success-subtle text-success rounded-pill px-2 py-1"
        if (status === "Draft") return "badge bg-warning-subtle text-warning rounded-pill px-2 py-1"
        return "badge bg-secondary-subtle text-secondary rounded-pill px-2 py-1"
    }

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <TopNavbar
                workspaceTitle="Provider workspace"
                userName={providerName}
                avatarUrl="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&h=120&fit=crop"
                onNotificationClick={() => { setStatusMessage("Notifications checked") }}
                onLogoClick={() => { navigate("/") }}
                onToggleSidebar={() => { setShowMobileSidebar(!showMobileSidebar) }}
            />

            <div className="d-flex flex-grow-1">
                <Sidebar
                    sectionTitle="PROVIDER WORKSPACE"
                    menuItems={providerMenuItems}
                    activeTab={activeTab}
                    changeTab={setActiveTab}
                    onLogout={handleLogout}
                    onHelpClick={handleHelpClick}
                    showMobileSidebar={showMobileSidebar}
                    closeMobileSidebar={() => { setShowMobileSidebar(false) }}
                />

                <main className="flex-grow-1 p-3 p-sm-4 p-lg-5">
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
                        <div>
                            <h1 className="h2 fw-bold mb-1">My services</h1>
                            <p className="text-muted small mb-0">
                                Your expertise, ready to book. Manage availability and pricing.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn btn-success px-3 py-2 fw-semibold rounded-3"
                            onClick={() => { setShowAddForm(!showAddForm) }}
                        >
                            + Add service
                        </button>
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    {/* Add service form */}
                    {showAddForm && (
                        <div className="card border rounded-4 p-3 p-md-4 bg-white mb-4">
                            <h2 className="h6 fw-bold text-dark mb-3">New service</h2>
                            <div className="row g-3">
                                <div className="col-12 col-md-6">
                                    <label htmlFor="newSvcName" className="form-label small fw-medium">Service name</label>
                                    <input
                                        id="newSvcName"
                                        type="text"
                                        className="form-control rounded-3 py-2"
                                        placeholder="e.g. Tire rotation"
                                        value={newServiceName}
                                        onChange={(e) => { setNewServiceName(e.target.value) }}
                                    />
                                </div>
                                <div className="col-12 col-md-6">
                                    <label htmlFor="newSvcCat" className="form-label small fw-medium">Category</label>
                                    <select
                                        id="newSvcCat"
                                        className="form-select rounded-3 py-2"
                                        value={newServiceCategory}
                                        onChange={(e) => { setNewServiceCategory(e.target.value) }}
                                    >
                                        <option>Maintenance</option>
                                        <option>Detailing</option>
                                        <option>Repair</option>
                                        <option>Tire & wheels</option>
                                        <option>Comfort</option>
                                        <option>Diagnostics</option>
                                    </select>
                                </div>
                                <div className="col-12 col-md-6">
                                    <label htmlFor="newSvcPrice" className="form-label small fw-medium">Price</label>
                                    <input
                                        id="newSvcPrice"
                                        type="text"
                                        className="form-control rounded-3 py-2"
                                        placeholder="$59"
                                        value={newServicePrice}
                                        onChange={(e) => { setNewServicePrice(e.target.value) }}
                                    />
                                </div>
                                <div className="col-12 col-md-6">
                                    <label htmlFor="newSvcDuration" className="form-label small fw-medium">Duration</label>
                                    <input
                                        id="newSvcDuration"
                                        type="text"
                                        className="form-control rounded-3 py-2"
                                        placeholder="1 hr"
                                        value={newServiceDuration}
                                        onChange={(e) => { setNewServiceDuration(e.target.value) }}
                                    />
                                </div>
                            </div>
                            <div className="d-flex gap-2 mt-3">
                                <button
                                    type="button"
                                    className="btn btn-success px-4 py-2 fw-semibold rounded-3"
                                    onClick={() => { handleAddService() }}
                                >
                                    Save service
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary px-4 py-2 fw-semibold rounded-3"
                                    onClick={() => { setShowAddForm(false) }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Filters row */}
                    <div className="row g-3 mb-4">
                        <div className="col-12 col-md-4">
                            <label htmlFor="searchSvc" className="form-label small fw-medium text-dark">
                                Search services
                            </label>
                            <input
                                id="searchSvc"
                                type="text"
                                className="form-control bg-white rounded-3 py-2"
                                placeholder="Search by service name..."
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
                                <option value="Comfort">Comfort</option>
                                <option value="Diagnostics">Diagnostics</option>
                            </select>
                        </div>
                        <div className="col-12 col-md-4">
                            <label htmlFor="statusFilter" className="form-label small fw-medium text-dark">
                                Status
                            </label>
                            <select
                                id="statusFilter"
                                className="form-select bg-white rounded-3 py-2"
                                value={statusFilter}
                                onChange={(e) => { setStatusFilter(e.target.value) }}
                            >
                                <option value="all">All services</option>
                                <option value="Active">Active</option>
                                <option value="Draft">Draft</option>
                            </select>
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="row g-3 mb-4">
                        <div className="col-12 col-md-4">
                            <div className="card border rounded-4 p-3 bg-white">
                                <div className="h3 fw-bold text-dark mb-1">{totalServices}</div>
                                <div className="small text-muted">Total services</div>
                                <div className="small text-success mt-1">Services in catalog now</div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4">
                            <div className="card border rounded-4 p-3 bg-white">
                                <div className="h3 fw-bold text-dark mb-1">{activeCount}</div>
                                <div className="small text-muted">Active services</div>
                                <div className="small text-success mt-1">Available to customers</div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4">
                            <div className="card border rounded-4 p-3 bg-white">
                                <div className="h3 fw-bold text-dark mb-1">{String(draftCount).padStart(2, "0")}</div>
                                <div className="small text-muted">Draft services</div>
                                <div className="small text-warning mt-1">Ready when you are</div>
                            </div>
                        </div>
                    </div>

                    {/* Services Table */}
                    <div className="card border rounded-4 bg-white">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead>
                                    <tr className="border-bottom">
                                        <th className="ps-4 py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Service name</th>
                                        <th className="py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Category</th>
                                        <th className="py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Price</th>
                                        <th className="py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Duration</th>
                                        <th className="py-3 small fw-semibold text-muted text-uppercase" style={{ fontSize: "11px" }}>Status</th>
                                        <th className="pe-4 py-3 small fw-semibold text-muted text-uppercase text-end" style={{ fontSize: "11px" }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredServices.map((svc) => (
                                        <tr key={svc.id} className="border-bottom">
                                            <td className="ps-4 py-3 fw-medium text-dark">{svc.name}</td>
                                            <td className="py-3 text-muted small">{svc.category}</td>
                                            <td className="py-3 text-muted small">{svc.price}</td>
                                            <td className="py-3 text-muted small">{svc.duration}</td>
                                            <td className="py-3">
                                                <span className={getStatusBadgeClass(svc.status)}>
                                                    {svc.status}
                                                </span>
                                            </td>
                                            <td className="pe-4 py-3 text-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-link text-decoration-none text-muted small p-0"
                                                    onClick={() => { handleEditService(svc) }}
                                                >
                                                    Edit service
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredServices.length === 0 && (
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

                    <div className="small text-muted mt-3">
                        Showing {filteredServices.length} of {totalServices} services
                    </div>
                </main>
            </div>
        </div>
    )
}

export default MyServicesPage
