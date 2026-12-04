import { useNavigate } from "react-router-dom"
import {
    LayoutGrid,
    Car,
    Wrench,
    Calendar,
    User,
    Users,
    Settings,
    Layers,
    Star,
    BarChart2,
    ClipboardList
} from "lucide-react"
import { clearDemoUser, getDemoUser } from "../data/bookingStore"

function getMenuIcon(key) {
    const iconProps = { size: 16, strokeWidth: 1.8, className: "flex-shrink-0" }
    switch (key) {
        case "overview":
            return <LayoutGrid {...iconProps} />
        case "vehicles":
            return <Car {...iconProps} />
        case "service":
        case "providers":
        case "services":
            return <Wrench {...iconProps} />
        case "bookings":
            return <Calendar {...iconProps} />
        case "requests":
            return <ClipboardList {...iconProps} />
        case "users":
            return <Users {...iconProps} />
        case "categories":
            return <Layers {...iconProps} />
        case "reviews":
            return <Star {...iconProps} />
        case "reports":
            return <BarChart2 {...iconProps} />
        case "profile":
            return <User {...iconProps} />
        default:
            return <Settings {...iconProps} />
    }
}

function Sidebar({
    sectionTitle = "CUSTOMER WORKSPACE",
    menuItems = [
        { key: "overview", label: "Overview" },
        { key: "vehicles", label: "My vehicles" },
        { key: "service", label: "Book a service" },
        { key: "bookings", label: "My bookings" },
        { key: "profile", label: "Profile & settings" }
    ],
    activeTab,
    changeTab,
    onLogout,
    onHelpClick,
    showMobileSidebar,
    closeMobileSidebar,
    mobilePillNav = false
}) {
    const navigate = useNavigate()

    function getItemClass(tabName) {
        if (activeTab === tabName) {
            return "list-group-item list-group-item-action border-0 rounded-3 mb-1 fw-bold text-success bg-success-subtle d-flex align-items-center gap-2"
        }
        return "list-group-item list-group-item-action border-0 rounded-3 mb-1 text-secondary bg-transparent d-flex align-items-center gap-2"
    }

    function handleSelectTab(tabName) {
        if (changeTab) {
            changeTab(tabName)
        }
        if (closeMobileSidebar) {
            closeMobileSidebar()
        }

        if (tabName === "vehicles") {
            navigate("/my-vehicles")
        } else if (tabName === "service" && sectionTitle === "CUSTOMER WORKSPACE") {
            navigate("/book-service")
        } else if (tabName === "services" && sectionTitle === "ADMIN WORKSPACE") {
            navigate("/service-management")
        } else if (tabName === "services" && sectionTitle === "PROVIDER WORKSPACE") {
            navigate("/provider-services")
        } else if (tabName === "myservices" && sectionTitle === "PROVIDER WORKSPACE") {
            navigate("/provider-services")
        } else if (tabName === "users" && sectionTitle === "ADMIN WORKSPACE") {
            navigate("/user-management")
        } else if (tabName === "providers" && sectionTitle === "ADMIN WORKSPACE") {
            navigate("/service-provider-management")
        } else if (tabName === "categories" && sectionTitle === "ADMIN WORKSPACE") {
            navigate("/category-management")
        } else if (tabName === "bookings" && sectionTitle === "CUSTOMER WORKSPACE") {
            navigate("/my-bookings")
        } else if (tabName === "bookings" && sectionTitle === "ADMIN WORKSPACE") {
            navigate("/booking-management")
        } else if (tabName === "overview" && sectionTitle === "PROVIDER WORKSPACE") {
            navigate("/provider-overview")
        } else if (tabName === "overview" && sectionTitle === "ADMIN WORKSPACE") {
            navigate("/reports-statistics")
        } else if (tabName === "overview") {
            navigate("/")
        } else if (tabName === "requests" && sectionTitle === "PROVIDER WORKSPACE") {
            navigate("/service-requests")
        } else if (tabName === "reviews") {
            navigate("/reviews-management")
        } else if (tabName === "reports") {
            navigate("/reports-statistics")
        } else if (tabName === "profile") {
            navigate("/profile-settings")
        }
    }

    function handleCloseMobile() {
        if (closeMobileSidebar) {
            closeMobileSidebar()
        }
    }

    function handleSwitchWorkspace(workspace) {
        handleCloseMobile()
        if (workspace === "CUSTOMER WORKSPACE") {
            navigate("/my-bookings")
        } else if (workspace === "PROVIDER WORKSPACE") {
            navigate("/provider-overview")
        } else if (workspace === "ADMIN WORKSPACE") {
            navigate("/reports-statistics")
        }
    }

    function handleLogoutClick() {
        clearDemoUser()
        if (onLogout) {
            onLogout()
        }
        handleCloseMobile()
        navigate("/login", { replace: true })
    }

    const currentUser = getDemoUser()
    const workspaces = [
        { title: "CUSTOMER WORKSPACE", label: "Customer", role: "customer" },
        { title: "PROVIDER WORKSPACE", label: "Provider", role: "provider" },
        { title: "ADMIN WORKSPACE", label: "Admin", role: "admin" }
    ].filter((ws) => !currentUser || ws.role === currentUser.role)

    const sidebarContent = (
        <div className="d-flex flex-column justify-content-between h-100">
            <div>
                {workspaces.length > 1 && (
                    <div className="d-flex gap-1 bg-light p-1 rounded-3 mb-3">
                        {workspaces.map((ws) => {
                            const isCurrent = sectionTitle === ws.title
                            return (
                                <button
                                    key={ws.title}
                                    type="button"
                                    className={`btn btn-sm flex-fill border-0 rounded-2 py-1 px-1 ${
                                        isCurrent
                                            ? "bg-white text-success fw-semibold shadow-sm"
                                            : "bg-transparent text-secondary"
                                    }`}
                                    style={{ fontSize: "11px" }}
                                    onClick={() => { handleSwitchWorkspace(ws.title) }}
                                >
                                    {ws.label}
                                </button>
                            )
                        })}
                    </div>
                )}

                <div
                    className="text-uppercase text-muted fw-semibold px-2 mb-2"
                    style={{ fontSize: "11px", letterSpacing: "0.5px" }}
                >
                    {sectionTitle}
                </div>

                <ul className="list-group list-group-flush">
                    {menuItems.map((item) => (
                        <li
                            key={item.key}
                            className={getItemClass(item.key)}
                            role="button"
                            style={{ fontSize: "14px", padding: "9px 12px" }}
                            onClick={() => { handleSelectTab(item.key) }}
                        >
                            {getMenuIcon(item.key)}
                            <span>{item.label}</span>
                        </li>
                    ))}
                </ul>

                <div className="bg-light rounded-3 p-3 mt-4">
                    <div className="fw-bold small mb-1 text-dark">A little help?</div>
                    <div className="text-muted small mb-2">Our care team is here for you.</div>
                    <button
                        type="button"
                        className="btn btn-link p-0 text-decoration-none fw-bold small text-dark"
                        onClick={() => { onHelpClick(); handleCloseMobile() }}
                    >
                        Help center
                    </button>
                </div>
            </div>

            <div className="pt-3">
                <button
                    type="button"
                    className="btn btn-link text-decoration-none text-secondary text-start w-100 px-2 py-1"
                    onClick={() => { handleCloseMobile(); navigate("/") }}
                >
                    Back to website
                </button>
                <button
                    type="button"
                    className="btn btn-link text-decoration-none text-secondary text-start w-100 px-2 py-1"
                    onClick={handleLogoutClick}
                >
                    Log out
                </button>
            </div>
        </div>
    )

    return (
        <>
            {mobilePillNav && (
                <nav className="d-flex flex-wrap gap-2 d-lg-none px-3 pt-3 pb-1">
                    {menuItems.map((item) => {
                        const isActive = activeTab === item.key
                        return (
                            <button
                                key={item.key}
                                type="button"
                                className={`btn btn-sm rounded-3 px-3 py-2 ${
                                    isActive
                                        ? "bg-success-subtle text-success fw-semibold border-0"
                                        : "bg-white text-secondary border"
                                }`}
                                style={{ fontSize: "13px" }}
                                onClick={() => { handleSelectTab(item.key) }}
                            >
                                {item.label}
                            </button>
                        )
                    })}
                </nav>
            )}

            <aside
                className="d-none d-lg-flex flex-column bg-white border-end p-3 flex-shrink-0"
                style={{ width: "240px", minHeight: "100%" }}
            >
                {sidebarContent}
            </aside>

            {!mobilePillNav && showMobileSidebar && (
                <div
                    className="offcanvas offcanvas-start show d-lg-none bg-white p-3"
                    tabIndex="-1"
                    style={{ width: "260px", visibility: "visible" }}
                >
                    <div className="offcanvas-header px-2 pt-0 pb-3 border-bottom mb-3">
                        <span className="fw-bold text-dark">Menu</span>
                        <button
                            type="button"
                            className="btn-close"
                            aria-label="Close"
                            onClick={() => { handleCloseMobile() }}
                        ></button>
                    </div>
                    <div className="offcanvas-body p-0">
                        {sidebarContent}
                    </div>
                </div>
            )}

            {!mobilePillNav && showMobileSidebar && (
                <div
                    className="offcanvas-backdrop fade show d-lg-none"
                    onClick={() => { handleCloseMobile() }}
                ></div>
            )}
        </>
    )
}

export default Sidebar
