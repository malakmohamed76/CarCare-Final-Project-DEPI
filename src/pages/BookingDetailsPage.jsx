import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { Check, Star } from "lucide-react"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import {
    GREEN_PRIMARY,
    GREEN_SOFT_BG,
    GREEN_SOFT_BORDER,
    useTransientMessage
} from "../components/workspaceConstants"

function BookingDetailsPage() {
    const profile = useContext(profileContext)
    const navigate = useNavigate()

    const [activeTab, setActiveTab] = useState("bookings")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useTransientMessage()

    const [bookingStatus, setBookingStatus] = useState("Confirmed")
    const [appointmentSlot, setAppointmentSlot] = useState("Saturday, November 14, 2026 at 10:00 AM")
    const [showRescheduleBox, setShowRescheduleBox] = useState(false)
    const [selectedSlot, setSelectedSlot] = useState("Saturday, November 14, 2026 at 10:00 AM")

    const fullUserName = `${profile.firstName} ${profile.lastName}`.trim() || "Alex Morgan"

    const journeySteps = [
        {
            id: 1,
            title: "Booking placed",
            subtitle: "Nov 10, 2026 · 8:42 AM",
            completed: true
        },
        {
            id: 2,
            title: "Confirmed by AutoPro",
            subtitle: "Nov 10, 2026 · 9:15 AM",
            completed: bookingStatus !== "Cancelled"
        },
        {
            id: 3,
            title: "Service in progress",
            subtitle: "Starts Nov 14 · 10:00 AM",
            completed: false
        },
        {
            id: 4,
            title: "Ready to go",
            subtitle: "Your provider will update you",
            completed: false
        }
    ]

    function handleConfirmReschedule() {
        setAppointmentSlot(selectedSlot)
        setBookingStatus("Confirmed")
        setShowRescheduleBox(false)
        setStatusMessage(`Appointment rescheduled to ${selectedSlot}`)
    }

    function handleCancelBooking() {
        if (bookingStatus === "Cancelled") {
            setBookingStatus("Confirmed")
            setStatusMessage("Booking #CC-2048 restored")
        } else {
            setBookingStatus("Cancelled")
            setShowRescheduleBox(false)
            setStatusMessage("Booking #CC-2048 has been cancelled")
        }
    }

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <TopNavbar
                workspaceTitle="Customer workspace"
                userName={fullUserName}
                avatarUrl={profile.avatarUrl}
                onNotificationClick={() => { setStatusMessage("Notifications checked") }}
                onLogoClick={() => { navigate("/profile-settings") }}
                onToggleSidebar={() => { setShowMobileSidebar(!showMobileSidebar) }}
                mobilePillNav={true}
            />

            <div className="d-flex flex-column flex-lg-row flex-grow-1">
                <Sidebar
                    sectionTitle="CUSTOMER WORKSPACE"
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
                            <h1 className="h2 fw-bold text-dark mb-1">Booking #CC-2048</h1>
                            <p className="text-muted small mb-0">
                                Booked on November 10, 2026 · Confirmation sent to your email
                            </p>
                        </div>

                        <div className="col-12 col-md-auto d-grid d-md-block">
                            <button
                                type="button"
                                className="btn text-white px-3 py-2 fw-semibold rounded-3 text-start text-md-center"
                                style={{ backgroundColor: GREEN_PRIMARY }}
                                onClick={() => { navigate("/my-bookings") }}
                            >
                                All bookings
                            </button>
                        </div>
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    <div
                        className="rounded-4 p-3 p-md-4 mb-4"
                        style={{
                            backgroundColor: bookingStatus === "Cancelled" ? "#fef2f2" : GREEN_SOFT_BG,
                            border: `1px solid ${bookingStatus === "Cancelled" ? "#fecaca" : GREEN_SOFT_BORDER}`
                        }}
                    >
                        <span
                            className="badge rounded-pill px-2 py-1 fw-semibold mb-2"
                            style={{
                                backgroundColor: bookingStatus === "Cancelled" ? "#fee2e2" : "#d4f0df",
                                color: bookingStatus === "Cancelled" ? "#b91c1c" : GREEN_PRIMARY,
                                fontSize: "11px"
                            }}
                        >
                            {bookingStatus}
                        </span>
                        <h2 className="h5 fw-bold text-dark mb-1">
                            {bookingStatus === "Cancelled"
                                ? "This booking has been cancelled."
                                : "You're booked. We'll see you soon!"}
                        </h2>
                        <div
                            className="small fw-medium"
                            style={{ color: bookingStatus === "Cancelled" ? "#b91c1c" : GREEN_PRIMARY }}
                        >
                            {appointmentSlot}
                        </div>
                    </div>

                    <div className="row g-4 align-items-start">
                        <div className="col-12 col-xl-7">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white">
                                <h2 className="h5 fw-bold text-dark mb-3">Full synthetic oil change</h2>

                                <img
                                    src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=900&h=460&fit=crop"
                                    alt="Mechanic inspecting engine for oil change"
                                    className="w-100 rounded-3 object-fit-cover mb-3"
                                    style={{ height: "230px" }}
                                />

                                <div className="d-flex align-items-center gap-2 mb-2">
                                    <span className="fw-bold text-dark">AutoPro Care</span>
                                    <span className="text-muted">·</span>
                                    <span className="d-inline-flex align-items-center gap-1 fw-semibold text-dark small">
                                        <Star size={14} fill="#f59e0b" color="#f59e0b" />
                                        4.9
                                    </span>
                                </div>

                                <div className="small text-secondary mb-1">
                                    1240 South Lamar Blvd, Austin, TX 78704
                                </div>
                                <div className="small text-secondary mb-1">
                                    Phone: (512) 555-0148
                                </div>
                                <div className="small text-secondary">
                                    Estimated duration: 45 minutes
                                </div>

                                <hr className="my-3" />

                                <div
                                    className="text-uppercase text-muted fw-semibold mb-2"
                                    style={{ fontSize: "11px", letterSpacing: "0.5px" }}
                                >
                                    YOUR VEHICLE
                                </div>
                                <div className="fw-bold text-dark small mb-1">2022 Toyota Camry · Silver</div>
                                <div className="small text-secondary mb-1">License plate: ABC-4821</div>
                                <div className="small text-secondary">
                                    Your note: Please check the tire pressure as well.
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-xl-5">
                            <div className="card border rounded-4 p-3 p-md-4 bg-white">
                                <h2 className="h5 fw-bold text-dark mb-4">Your service journey</h2>

                                <div className="d-flex flex-column gap-3">
                                    {journeySteps.map((step) => (
                                        <div key={step.id} className="d-flex align-items-start gap-3">
                                            <div
                                                className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 fw-bold"
                                                style={{
                                                    width: "26px",
                                                    height: "26px",
                                                    fontSize: "12px",
                                                    backgroundColor: step.completed ? GREEN_SOFT_BG : "#f3f4f6",
                                                    color: step.completed ? GREEN_PRIMARY : "#4b5563",
                                                    border: `1px solid ${step.completed ? GREEN_SOFT_BORDER : "#e5e7eb"}`
                                                }}
                                            >
                                                {step.completed ? <Check size={14} strokeWidth={2.5} /> : step.id}
                                            </div>
                                            <div>
                                                <div className="fw-semibold text-dark small">{step.title}</div>
                                                <div className="text-muted" style={{ fontSize: "12px" }}>
                                                    {step.subtitle}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <hr className="my-4" />

                                <div
                                    className="text-uppercase text-muted fw-semibold mb-3"
                                    style={{ fontSize: "11px", letterSpacing: "0.5px" }}
                                >
                                    PAYMENT SUMMARY
                                </div>

                                <div className="d-flex justify-content-between small text-secondary mb-2">
                                    <span>Service</span>
                                    <span className="text-dark fw-medium">$79.00</span>
                                </div>
                                <div className="d-flex justify-content-between small text-secondary mb-2">
                                    <span>Booking fee</span>
                                    <span className="text-dark fw-medium">$0.00</span>
                                </div>
                                <div className="d-flex justify-content-between small fw-bold text-dark pt-2 border-top mb-4">
                                    <span>Total due at workshop</span>
                                    <span>$79.00</span>
                                </div>

                                {showRescheduleBox && (
                                    <div className="bg-light border rounded-3 p-3 mb-3">
                                        <label
                                            htmlFor="rescheduleSlot"
                                            className="form-label small fw-semibold text-dark"
                                        >
                                            Choose a new appointment time
                                        </label>
                                        <select
                                            id="rescheduleSlot"
                                            className="form-select form-select-sm mb-2"
                                            value={selectedSlot}
                                            onChange={(e) => { setSelectedSlot(e.target.value) }}
                                        >
                                            <option value="Saturday, November 14, 2026 at 10:00 AM">
                                                Saturday, Nov 14, 2026 at 10:00 AM
                                            </option>
                                            <option value="Monday, November 16, 2026 at 9:30 AM">
                                                Monday, Nov 16, 2026 at 9:30 AM
                                            </option>
                                            <option value="Tuesday, November 17, 2026 at 2:00 PM">
                                                Tuesday, Nov 17, 2026 at 2:00 PM
                                            </option>
                                        </select>
                                        <div className="d-flex gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-sm text-white fw-semibold"
                                                style={{ backgroundColor: GREEN_PRIMARY }}
                                                onClick={handleConfirmReschedule}
                                            >
                                                Confirm time
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => { setShowRescheduleBox(false) }}
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <div className="d-grid gap-2">
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary bg-white text-dark fw-semibold py-2 rounded-3 small"
                                        onClick={() => { setShowRescheduleBox(!showRescheduleBox) }}
                                    >
                                        Reschedule appointment
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary bg-white text-dark fw-semibold py-2 rounded-3 small"
                                        onClick={handleCancelBooking}
                                    >
                                        {bookingStatus === "Cancelled" ? "Restore booking" : "Cancel booking"}
                                    </button>
                                </div>

                                <div className="text-muted mt-3" style={{ fontSize: "12px" }}>
                                    Free cancellation before Nov 13, 10:00 AM.
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default BookingDetailsPage
