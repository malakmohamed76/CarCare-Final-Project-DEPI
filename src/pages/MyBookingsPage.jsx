import { useContext, useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, Wrench } from "lucide-react"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import { formatDate, getDemoUser, getSavedBookings, saveBookings, addMonthsToDate } from "../data/bookingStore"
import { getBookings, updateBooking } from "../services/api"
import "./ServiceDetailsPage.css"
import "./BookingFlow.css"

function todayString() {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
}

function daysUntil(dateString) {
  if (!dateString) return null
  const today = new Date(`${todayString()}T00:00:00`)
  const target = new Date(`${dateString}T00:00:00`)
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24))
}

export default function MyBookingsPage() {
  const navigate = useNavigate()
  const profile = useContext(profileContext)
  const user = getDemoUser()
  const [showMobileSidebar, setShowMobileSidebar] = useState(false)
  const [bookings, setBookings] = useState(() =>
    getSavedBookings().filter((booking) => !booking.userEmail || booking.userEmail === user?.email)
  )

  useEffect(() => {
    let active = true
    async function loadRemoteBookings() {
      const data = await getBookings()
      if (!active || !Array.isArray(data) || data.length === 0) return
      const mapped = data
        .filter((bk) => !bk.user_email || !user?.email || bk.user_email === user.email)
        .map((bk) => ({
          id: bk.id,
          serviceId: bk.service_id || "routine-maintenance",
          serviceName: bk.service_name || "Car Care Service",
          car: bk.vehicle || "Vehicle",
          date: bk.date || "",
          time: bk.time || "10:00 AM",
          provider: bk.provider || "AutoPro Care",
          reminderMonths: Number(bk.reminder_months || 0),
          status: String(bk.status || "").toLowerCase() === "completed" ? "completed" : "booked",
          completedAt: bk.completed_at || "",
          nextReminderDate: bk.next_reminder_date || "",
          userEmail: bk.user_email || user?.email || "",
        }))
      if (mapped.length > 0) {
        setBookings(mapped)
      }
    }
    loadRemoteBookings()
    return () => { active = false }
  }, [user?.email])

  function markCompleted(id) {
    const completedDate = todayString()
    const targetBooking = bookings.find((b) => b.id === id)
    const nextReminderDate = targetBooking?.reminderMonths
      ? addMonthsToDate(completedDate, targetBooking.reminderMonths)
      : ""

    const allBookings = getSavedBookings().map((booking) => {
      if (booking.id !== id) return booking
      return {
        ...booking,
        status: "completed",
        completedAt: completedDate,
        nextReminderDate,
      }
    })
    saveBookings(allBookings)
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id
          ? { ...booking, status: "completed", completedAt: completedDate, nextReminderDate }
          : booking
      )
    )

    updateBooking(id, {
      status: "Completed",
      completed_at: completedDate,
      next_reminder_date: nextReminderDate,
    }).catch((err) => {
      console.warn("Booking completion saved locally (Xano sync skipped):", err?.message || err)
    })
  }

  const activeReminders = bookings.filter((booking) => booking.status === "completed" && booking.nextReminderDate)
  const fullUserName = `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() || user?.name || "Customer"

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <TopNavbar
        workspaceTitle="Customer workspace"
        userName={fullUserName}
        avatarUrl={profile?.avatarUrl}
        onNotificationClick={() => {}}
        onLogoClick={() => navigate("/")}
        onToggleSidebar={() => setShowMobileSidebar(!showMobileSidebar)}
      />

      <div className="d-flex flex-grow-1">
        <Sidebar
          activeTab="bookings"
          showMobileSidebar={showMobileSidebar}
          closeMobileSidebar={() => setShowMobileSidebar(false)}
        />

        <main className="flex-grow-1 p-3 p-sm-4 p-lg-5">
          <div className="detail-site bg-transparent" style={{ minHeight: "auto" }}>
            <div className="booking-main">
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
                <div className="booking-heading mb-0">
                  <p className="detail-eyebrow">YOUR CAR CARE</p>
                  <h1>My bookings &amp; reminders</h1>
                  <p>Keep track of appointments and see when your next service is due.</p>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <Link to="/booking-details" className="btn btn-outline-secondary px-3 py-2 fw-semibold rounded-3">
                    Track sample appointment
                  </Link>
                  <Link to="/book-service" className="btn btn-success px-3 py-2 fw-semibold rounded-3">
                    + Book a service
                  </Link>
                </div>
              </div>

              {activeReminders.length > 0 && (
                <section className="reminder-overview">
                  <span className="detail-icon"><CalendarDays size={20} /></span>
                  <div>
                    <p className="detail-eyebrow">UPCOMING FOLLOW-UPS</p>
                    <h2>{activeReminders.length} automatic {activeReminders.length === 1 ? "reminder" : "reminders"}</h2>
                    <p>These dates were calculated from when each service was marked completed.</p>
                  </div>
                </section>
              )}

              {bookings.length === 0 ? (
                <section className="booking-empty">
                  <span className="detail-icon"><CalendarDays size={22} /></span>
                  <h2>No bookings yet</h2>
                  <p>Choose a service and book an appointment to see it here.</p>
                  <Link to="/book-service" className="detail-primary">
                    Book a service <ArrowRight size={16} />
                  </Link>
                </section>
              ) : (
                <div className="customer-bookings-list">
                  {bookings.map((booking) => {
                    const days = daysUntil(booking.nextReminderDate)
                    const reminderText =
                      days === null
                        ? ""
                        : days < 0
                          ? `Overdue by ${Math.abs(days)} days`
                          : days === 0
                            ? "Due today"
                            : `In ${days} days`
                    return (
                      <article className="customer-booking-card" key={booking.id}>
                        <div className="customer-booking-icon"><Wrench size={20} /></div>
                        <div className="customer-booking-content">
                          <div className="customer-booking-title">
                            <div>
                              <p className="detail-eyebrow">
                                {booking.status === "completed" ? "SERVICE COMPLETED" : "APPOINTMENT REQUEST"}
                              </p>
                              <h2>{booking.serviceName}</h2>
                            </div>
                            <span className={`booking-status ${booking.status}`}>
                              {booking.status === "completed" ? "Completed" : "Booked"}
                            </span>
                          </div>
                          <div className="customer-booking-meta">
                            <span><b>Car</b>{booking.car}</span>
                            <span><b>Appointment</b>{formatDate(booking.date)} · {booking.time}</span>
                            <span><b>Provider</b>{booking.provider}</span>
                          </div>
                          {booking.status === "booked" ? (
                            <div className="booking-next-step">
                              <p><Clock3 size={15} /> After the visit, mark the service completed to start its reminder timer.</p>
                              <button type="button" onClick={() => markCompleted(booking.id)}>
                                <CheckCircle2 size={15} /> Mark completed
                              </button>
                            </div>
                          ) : booking.nextReminderDate ? (
                            <div className={`booking-reminder-result ${days <= 30 ? "soon" : ""}`}>
                              <CalendarDays size={17} />
                              <span>
                                <b>Next reminder: {formatDate(booking.nextReminderDate)}</b>
                                <small>{reminderText} · {booking.reminderMonths} months after completion</small>
                              </span>
                            </div>
                          ) : (
                            <div className="booking-reminder-result">
                              <CheckCircle2 size={17} />
                              <span>
                                <b>Service marked completed</b>
                                <small>No follow-up reminder was selected.</small>
                              </span>
                            </div>
                          )}
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
