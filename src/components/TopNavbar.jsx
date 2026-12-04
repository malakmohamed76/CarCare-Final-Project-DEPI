import { useState } from "react"
import { useNavigate } from "react-router-dom"

function TopNavbar({
    workspaceTitle = "Customer workspace",
    userName,
    firstName = "",
    lastName = "",
    avatarUrl,
    onNotificationClick,
    onLogoClick,
    onToggleSidebar,
    mobilePillNav = false
}) {
    const [showNotificationNote, setShowNotificationNote] = useState(false)
    const [showMobileWorkspaceMenu, setShowMobileWorkspaceMenu] = useState(false)
    const navigate = useNavigate()
    const displayName = (userName || `${firstName} ${lastName}`).trim() || "User"
    const shortWorkspace = workspaceTitle.replace(/\s*workspace$/i, "")

    function handleMobileWorkspaceSelect(path) {
        setShowMobileWorkspaceMenu(false)
        navigate(path)
    }

    return (
        <header className="navbar bg-white border-bottom px-3 px-md-4 py-2 position-relative">
            <div className="d-flex align-items-center gap-2 gap-md-4 gap-lg-5">
                {!mobilePillNav && (
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm d-lg-none"
                        aria-label="Toggle menu"
                        onClick={() => { onToggleSidebar() }}
                    >
                        ☰
                    </button>
                )}

                <button
                    type="button"
                    className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2 fw-bold fs-5 text-dark"
                    onClick={() => { onLogoClick() }}
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0f7b3e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M5 17h14v-5l-2-5H7L5 12v5z" />
                        <circle cx="7.5" cy="17" r="1.5" />
                        <circle cx="16.5" cy="17" r="1.5" />
                    </svg>
                    <span>Car Care</span>
                </button>

                <span className="text-muted small d-none d-lg-inline">{workspaceTitle}</span>
            </div>

            {mobilePillNav && (
                <div className="d-lg-none position-relative">
                    <button
                        type="button"
                        className="btn btn-link text-decoration-none text-dark fw-medium small p-1"
                        onClick={() => { setShowMobileWorkspaceMenu(!showMobileWorkspaceMenu) }}
                    >
                        {shortWorkspace}
                    </button>
                    {showMobileWorkspaceMenu && (
                        <div
                            className="card position-absolute end-0 shadow-sm p-1 bg-white border rounded-3"
                            style={{ top: "36px", minWidth: "150px", zIndex: 1060 }}
                        >
                            <button
                                type="button"
                                className="btn btn-sm btn-link text-decoration-none text-dark text-start px-2 py-1"
                                onClick={() => { handleMobileWorkspaceSelect("/my-bookings") }}
                            >
                                Customer
                            </button>
                            <button
                                type="button"
                                className="btn btn-sm btn-link text-decoration-none text-dark text-start px-2 py-1"
                                onClick={() => { handleMobileWorkspaceSelect("/provider-overview") }}
                            >
                                Provider
                            </button>
                            <button
                                type="button"
                                className="btn btn-sm btn-link text-decoration-none text-dark text-start px-2 py-1"
                                onClick={() => { handleMobileWorkspaceSelect("/reports-statistics") }}
                            >
                                Admin
                            </button>
                        </div>
                    )}
                </div>
            )}

            <div className={`${mobilePillNav ? "d-none d-lg-flex" : "d-flex"} align-items-center gap-2 gap-md-3`}>
                <button
                    type="button"
                    className="btn btn-link text-secondary p-1"
                    aria-label="Notifications"
                    onClick={() => {
                        setShowNotificationNote(!showNotificationNote)
                        onNotificationClick()
                    }}
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                </button>

                <div className="d-flex align-items-center gap-2">
                    <img
                        src={avatarUrl}
                        alt={displayName}
                        className="rounded-circle object-fit-cover"
                        style={{ width: "34px", height: "34px" }}
                    />
                    <span className="small fw-medium text-dark d-none d-sm-inline">{displayName}</span>
                </div>
            </div>

            {showNotificationNote && (
                <div
                    className="card position-absolute shadow-sm px-3 py-2 small text-secondary bg-white border rounded-3"
                    style={{ top: "58px", right: "16px", zIndex: 1050 }}
                >
                    No new notifications
                </div>
            )}
        </header>
    )
}

export default TopNavbar