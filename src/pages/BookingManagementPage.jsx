import { useState, useEffect, useContext } from "react"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import BookingStatsRow from "./BookingStatsRow"
import BookingsTableCard from "./BookingsTableCard"
import PersonalInfoCard from "./PersonalInfoCard"
import SecuritySettingsCard from "./SecuritySettingsCard"
import { getBookings, updateBooking } from "../services/api"

function BookingManagementPage() {
    const profile = useContext(profileContext)

    const initialBookings = [
        {
            id: 1,
            code: "#CC-2051",
            customerName: "Emma",
            service: "Brake inspection",
            provider: "AutoPro Care",
            date: "Nov 14",
            amount: "$99",
            status: "Pending"
        },
        {
            id: 2,
            code: "#CC-2048",
            customerName: "Alex",
            service: "Oil change",
            provider: "AutoPro Care",
            date: "Nov 14",
            amount: "$79",
            status: "Confirmed"
        },
        {
            id: 3,
            code: "#CC-2042",
            customerName: "Noah",
            service: "Wheel alignment",
            provider: "AutoPro Care",
            date: "Nov 13",
            amount: "$89",
            status: "In progress"
        },
        {
            id: 4,
            code: "#CC-2036",
            customerName: "Olivia",
            service: "Vehicle inspection",
            provider: "AutoPro Care",
            date: "Nov 12",
            amount: "$129",
            status: "Completed"
        },
        {
            id: 5,
            code: "#CC-2031",
            customerName: "James",
            service: "Detailing",
            provider: "Greenline Auto",
            date: "Nov 11",
            amount: "$149",
            status: "Completed"
        },
        {
            id: 6,
            code: "#CC-2028",
            customerName: "Mia",
            service: "AC recharge",
            provider: "Urban Auto Lab",
            date: "Nov 11",
            amount: "$119",
            status: "Cancelled"
        }
    ]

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

    const [activeTab, setActiveTab] = useState("bookings")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useState("")

    const [bookings, setBookings] = useState(initialBookings)
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [dateRange, setDateRange] = useState("November 2026")

    useEffect(() => {
        if (statusMessage !== "") {
            const timer = setTimeout(() => {
                setStatusMessage("")
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [statusMessage])

    useEffect(() => {
        async function loadBookings() {
            const data = await getBookings()
            if (data && Array.isArray(data) && data.length > 0) {
                const formatted = data.map((bk, idx) => ({
                    id: bk.id || idx + 1,
                    code: bk.booking_code || `#CC-${1000 + idx}`,
                    customerName: bk.customer_name || "Customer",
                    service: bk.service_name || "Service",
                    provider: "AutoPro Care",
                    date: bk.date || "Nov 14",
                    amount: typeof bk.total_price === "number" ? `$${bk.total_price}` : (bk.total_price || "$79"),
                    status: bk.status || "Confirmed"
                }))
                setBookings(formatted)
            }
        }
        loadBookings()
    }, [])

    function handleExportBookings() {
        setStatusMessage(`Exported ${filteredBookings.length} bookings for ${dateRange}`)
    }

    function handleReviewBooking(bookingItem) {
        const nextStatusMap = {
            "Pending": "Confirmed",
            "Confirmed": "In progress",
            "In progress": "Completed",
            "Completed": "Completed",
            "Cancelled": "Pending"
        }
        const updatedStatus = nextStatusMap[bookingItem.status] || "Confirmed"
        const updated = bookings.map((bk) => {
            if (bk.id === bookingItem.id) {
                setStatusMessage(`Booking ${bk.code} (${bk.customerName}) → ${updatedStatus}`)
                return { ...bk, status: updatedStatus }
            }
            return bk
        })
        setBookings(updated)
        updateBooking(bookingItem.id, { status: updatedStatus }).catch((err) => {
            console.warn("Booking updated locally (Xano sync skipped):", err?.message || err)
        })
    }

    function handleAvatarChange(e) {
        if (e.target.files && e.target.files[0]) {
            const newUrl = URL.createObjectURL(e.target.files[0])
            profile.setAvatarUrl(newUrl)
            setStatusMessage("Profile photo updated")
        }
    }

    function handleSaveChanges() {
        setStatusMessage("All changes saved successfully")
    }

    function handleSavePersonal() {
        setStatusMessage("Personal information saved")
    }

    function handleUpdatePassword() {
        if (profile.newPassword === "") {
            setStatusMessage("Please enter a new password first")
            return
        }
        profile.setCurrentPassword(profile.newPassword)
        profile.setNewPassword("")
        setStatusMessage("Password updated")
    }

    function handleLogout() {
        setStatusMessage("Logged out")
    }

    function handleHelpClick() {
        setStatusMessage("Help center opened")
    }

    const filteredBookings = bookings.filter((bk) => {
        const query = searchQuery.trim().toLowerCase()
        const matchesSearch =
            query === "" ||
            bk.code.toLowerCase().includes(query) ||
            bk.customerName.toLowerCase().includes(query) ||
            bk.provider.toLowerCase().includes(query) ||
            bk.service.toLowerCase().includes(query)

        const matchesStatus =
            statusFilter === "all" || bk.status === statusFilter

        return matchesSearch && matchesStatus
    })

    const fullUserName = `${profile.firstName} ${profile.lastName}`.trim()

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <TopNavbar
                workspaceTitle="Admin workspace"
                userName={fullUserName}
                avatarUrl={profile.avatarUrl}
                onNotificationClick={() => { setStatusMessage("Notifications checked") }}
                onLogoClick={() => { setActiveTab("overview") }}
                onToggleSidebar={() => { setShowMobileSidebar(!showMobileSidebar) }}
            />

            <div className="d-flex flex-grow-1">
                <Sidebar
                    sectionTitle="ADMIN WORKSPACE"
                    menuItems={adminMenuItems}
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
                            <h1 className="h2 fw-bold mb-1">
                                {activeTab === "profile" ? "Profile & settings" : "Booking management"}
                            </h1>
                            <p className="text-muted small mb-0">
                                {activeTab === "profile"
                                    ? "Your details, preferences and account security."
                                    : "Every appointment, from first request to final handover."}
                            </p>
                        </div>

                        {activeTab === "profile" ? (
                            <button
                                type="button"
                                className="btn btn-success px-3 py-2 fw-semibold rounded-3"
                                onClick={() => { handleSaveChanges() }}
                            >
                                Save changes
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="btn btn-success px-3 py-2 fw-semibold rounded-3"
                                onClick={() => { handleExportBookings() }}
                            >
                                Export bookings
                            </button>
                        )}
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    {activeTab === "bookings" ? (
                        <>
                            <BookingStatsRow
                                totalThisMonth="1,842"
                                upcomingCount="126"
                                inProgressCount="34"
                                completionRate="96%"
                            />

                            <div className="row g-3 mb-4">
                                <div className="col-12 col-md-4">
                                    <label htmlFor="searchBookings" className="form-label small fw-medium text-dark">
                                        Search bookings
                                    </label>
                                    <input
                                        id="searchBookings"
                                        type="text"
                                        className="form-control bg-white rounded-3 py-2"
                                        placeholder="Booking ID, customer or provider..."
                                        value={searchQuery}
                                        onChange={(e) => { setSearchQuery(e.target.value) }}
                                    />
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
                                        <option value="all">All statuses</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Confirmed">Confirmed</option>
                                        <option value="In progress">In progress</option>
                                        <option value="Completed">Completed</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </div>

                                <div className="col-12 col-md-4">
                                    <label htmlFor="dateRange" className="form-label small fw-medium text-dark">
                                        Date range
                                    </label>
                                    <select
                                        id="dateRange"
                                        className="form-select bg-white rounded-3 py-2"
                                        value={dateRange}
                                        onChange={(e) => { setDateRange(e.target.value) }}
                                    >
                                        <option value="November 2026">November 2026</option>
                                        <option value="October 2026">October 2026</option>
                                        <option value="September 2026">September 2026</option>
                                    </select>
                                </div>
                            </div>

                            <BookingsTableCard
                                bookings={filteredBookings}
                                totalBookingsLabel="1,842"
                                onReviewBooking={handleReviewBooking}
                            />

                            <div className="card border rounded-4 p-3 p-md-4 bg-white">
                                <h2 className="h6 fw-bold text-dark mb-1">Keep every booking on track.</h2>
                                <p className="text-muted small mb-0">
                                    Review appointment details and service status. Cancellations remain visible for a complete audit trail.
                                </p>
                            </div>
                        </>
                    ) : activeTab === "profile" ? (
                        <div className="row g-4 align-items-start">
                            <div className="col-12 col-xl-6">
                                <PersonalInfoCard
                                    firstName={profile.firstName}
                                    lastName={profile.lastName}
                                    email={profile.email}
                                    phone={profile.phone}
                                    address={profile.address}
                                    avatarUrl={profile.avatarUrl}
                                    setFirstName={profile.setFirstName}
                                    setLastName={profile.setLastName}
                                    setEmail={profile.setEmail}
                                    setPhone={profile.setPhone}
                                    setAddress={profile.setAddress}
                                    onAvatarChange={handleAvatarChange}
                                    onSavePersonal={handleSavePersonal}
                                />
                            </div>

                            <div className="col-12 col-xl-6">
                                <SecuritySettingsCard
                                    currentPassword={profile.currentPassword}
                                    newPassword={profile.newPassword}
                                    emailConfirmations={profile.emailConfirmations}
                                    appointmentReminders={profile.appointmentReminders}
                                    offersAndTips={profile.offersAndTips}
                                    language={profile.language}
                                    memberSince={profile.memberSince}
                                    setCurrentPassword={profile.setCurrentPassword}
                                    setNewPassword={profile.setNewPassword}
                                    setEmailConfirmations={profile.setEmailConfirmations}
                                    setAppointmentReminders={profile.setAppointmentReminders}
                                    setOffersAndTips={profile.setOffersAndTips}
                                    setLanguage={profile.setLanguage}
                                    onUpdatePassword={handleUpdatePassword}
                                    onLogout={handleLogout}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="card border rounded-4 p-4 bg-white">
                            <h2 className="h5 fw-bold">Section: {activeTab}</h2>
                            <p className="text-muted mb-0">
                                Click &quot;Bookings&quot; or &quot;Profile &amp; settings&quot; on the sidebar to return.
                            </p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}

export default BookingManagementPage