import { useState, useEffect, useContext } from "react"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import ReviewStatsRow from "./ReviewStatsRow"
import ReviewItemCard from "./ReviewItemCard"
import PersonalInfoCard from "./PersonalInfoCard"
import SecuritySettingsCard from "./SecuritySettingsCard"
import { getReviews, updateReview } from "../services/api"

function ReviewsManagementPage() {
    const profile = useContext(profileContext)

    const initialReviews = [
        {
            id: 1,
            customerName: "Sarah Mitchell",
            providerName: "AutoPro Care",
            date: "Nov 10, 2026",
            bookingType: "Verified booking",
            rating: 5,
            status: "Published",
            comment: "Easy booking, friendly team, and no surprises on the bill. My Camry runs beautifully."
        },
        {
            id: 2,
            customerName: "James Carter",
            providerName: "Greenline Auto",
            date: "Nov 9, 2026",
            bookingType: "Verified booking",
            rating: 5,
            status: "Published",
            comment: "The detailing was exceptional. The interior looks brand new. Great attention to detail."
        },
        {
            id: 3,
            customerName: "Lucas Martin",
            providerName: "Precision Garage",
            date: "Nov 8, 2026",
            bookingType: "Verified booking",
            rating: 3,
            status: "Flagged",
            comment: "I had to wait longer than expected. The team explained the delay, but communication could be better."
        },
        {
            id: 4,
            customerName: "Emma Davis",
            providerName: "AutoPro Care",
            date: "Nov 7, 2026",
            bookingType: "Verified booking",
            rating: 5,
            status: "Published",
            comment: "Honest pricing and quick service. I loved being able to track everything in one place."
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

    const [activeTab, setActiveTab] = useState("reviews")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useState("")

    const [reviews, setReviews] = useState(initialReviews)
    const [searchQuery, setSearchQuery] = useState("")
    const [ratingFilter, setRatingFilter] = useState("all")
    const [statusFilter, setStatusFilter] = useState("all")

    useEffect(() => {
        if (statusMessage !== "") {
            const timer = setTimeout(() => {
                setStatusMessage("")
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [statusMessage])

    useEffect(() => {
        async function loadReviews() {
            const data = await getReviews()
            if (Array.isArray(data) && data.length > 0) {
                setReviews(data.map((rev, idx) => ({
                    id: rev.id || idx + 1,
                    customerName: rev.customer_name || "Customer",
                    providerName: rev.provider_name || "AutoPro Care",
                    date: rev.date || "Nov 2026",
                    bookingType: rev.booking_type || "Verified booking",
                    rating: Number(rev.rating || 5),
                    status: rev.status || "Published",
                    comment: rev.comment || ""
                })))
            }
        }
        loadReviews()
    }, [])

    function handleModerateReview(id) {
        const target = reviews.find((rev) => rev.id === id)
        const nextStatus = target?.status === "Published" ? "Flagged" : "Published"
        const updatedReviews = reviews.map((rev) => {
            if (rev.id === id) {
                setStatusMessage(`Review by ${rev.customerName} marked as ${nextStatus}`)
                return { ...rev, status: nextStatus }
            }
            return rev
        })
        setReviews(updatedReviews)
        updateReview(id, { status: nextStatus }).catch((err) => {
            console.warn("Review updated locally (Xano sync skipped):", err?.message || err)
        })
    }

    function handleViewProvider(providerName) {
        setStatusMessage(`Viewing provider: ${providerName}`)
    }

    function handleViewReports() {
        setActiveTab("reports")
        setStatusMessage("Opened reports & statistics")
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

    const filteredReviews = reviews.filter((rev) => {
        const matchesSearch =
            searchQuery.trim() === "" ||
            rev.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            rev.providerName.toLowerCase().includes(searchQuery.toLowerCase())

        const matchesRating =
            ratingFilter === "all" || rev.rating === Number(ratingFilter)

        const matchesStatus =
            statusFilter === "all" || rev.status === statusFilter

        return matchesSearch && matchesRating && matchesStatus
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
                                {activeTab === "profile" ? "Profile & settings" : "Reviews management"}
                            </h1>
                            <p className="text-muted small mb-0">
                                {activeTab === "profile"
                                    ? "Your details, preferences and account security."
                                    : "Protect the trust that keeps Car Care moving."}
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
                                onClick={() => { handleViewReports() }}
                            >
                                View reports
                            </button>
                        )}
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    {activeTab === "reviews" ? (
                        <>
                            <ReviewStatsRow
                                totalReviews="2,418"
                                averageRating="4.9"
                                flaggedCount="12"
                                publishedRate="98%"
                            />

                            <div className="row g-3 mb-4">
                                <div className="col-12 col-md-4">
                                    <label htmlFor="searchReviews" className="form-label small fw-medium text-dark">
                                        Search reviews
                                    </label>
                                    <input
                                        id="searchReviews"
                                        type="text"
                                        className="form-control bg-white rounded-3 py-2"
                                        placeholder="Customer or provider..."
                                        value={searchQuery}
                                        onChange={(e) => { setSearchQuery(e.target.value) }}
                                    />
                                </div>

                                <div className="col-12 col-md-4">
                                    <label htmlFor="ratingFilter" className="form-label small fw-medium text-dark">
                                        Rating
                                    </label>
                                    <select
                                        id="ratingFilter"
                                        className="form-select bg-white rounded-3 py-2"
                                        value={ratingFilter}
                                        onChange={(e) => { setRatingFilter(e.target.value) }}
                                    >
                                        <option value="all">All ratings</option>
                                        <option value="5">5 stars</option>
                                        <option value="4">4 stars</option>
                                        <option value="3">3 stars</option>
                                        <option value="2">2 stars</option>
                                        <option value="1">1 star</option>
                                    </select>
                                </div>

                                <div className="col-12 col-md-4">
                                    <label htmlFor="statusFilter" className="form-label small fw-medium text-dark">
                                        Moderation status
                                    </label>
                                    <select
                                        id="statusFilter"
                                        className="form-select bg-white rounded-3 py-2"
                                        value={statusFilter}
                                        onChange={(e) => { setStatusFilter(e.target.value) }}
                                    >
                                        <option value="all">All reviews</option>
                                        <option value="Published">Published</option>
                                        <option value="Flagged">Flagged</option>
                                    </select>
                                </div>
                            </div>

                            {filteredReviews.length > 0 ? (
                                filteredReviews.map((rev) => (
                                    <ReviewItemCard
                                        key={rev.id}
                                        review={rev}
                                        onModerate={handleModerateReview}
                                        onViewProvider={handleViewProvider}
                                    />
                                ))
                            ) : (
                                <div className="card border rounded-4 p-4 bg-white text-center text-muted mb-3">
                                    No matching reviews found.
                                </div>
                            )}

                            <div className="small text-muted mt-2">
                                Showing {filteredReviews.length} of 2,418 reviews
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
                                Click &quot;Reviews&quot; or &quot;Profile &amp; settings&quot; on the sidebar to return.
                            </p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}

export default ReviewsManagementPage