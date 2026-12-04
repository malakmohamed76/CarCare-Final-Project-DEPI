import { useContext, useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Clock3 } from "lucide-react"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import { getServiceById, services } from "../data/services"
import { createBookingCode, createBookingId, getDemoUser, getSavedBookings, saveBookings } from "../data/bookingStore"
import { createBooking } from "../services/api"
import "./ServiceDetailsPage.css"
import "./BookingFlow.css"

function getTomorrow() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
}

export default function BookServicePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const profile = useContext(profileContext)

  const service = getServiceById(searchParams.get("serviceId"))
  const prefilledCar = searchParams.get("car") || ""
  const user = getDemoUser()

  const [showMobileSidebar, setShowMobileSidebar] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [reminderMonths, setReminderMonths] = useState(String(service.reminderMonths))

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const car = String(form.get("car") || "").trim()
    const date = String(form.get("date") || "")
    const time = String(form.get("time"))
    const provider = String(form.get("provider"))

    if (!car || !date) {
      setError("Please enter your vehicle and select a service date.")
      return
    }

    const booking = {
      id: createBookingId(),
      serviceId: service.id,
      serviceName: service.name,
      car,
      date,
      time,
      provider,
      reminderMonths: Number(reminderMonths),
      status: "booked",
      createdAt: new Date().toISOString(),
      userEmail: user?.email || profile?.email || "",
    }

    setIsSubmitting(true)
    saveBookings([booking, ...getSavedBookings()])

    try {
      const numericPrice = Number.parseInt(String(service.price).replace(/[^0-9]/g, ""), 10) || 0
      await createBooking({
        booking_code: createBookingCode(),
        customer_name: user?.name || `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim(),
        user_email: user?.email || profile?.email || "",
        service_id: service.id,
        service_name: service.name,
        vehicle: car,
        date,
        time,
        provider,
        total_price: numericPrice,
        reminder_months: Number(reminderMonths),
        status: "Pending",
      })
    } catch (err) {
      console.warn("Booking saved locally (Xano sync skipped):", err?.message || err)
    } finally {
      setIsSubmitting(false)
    }

    setSaved(true)
    setError("")
  }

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
          activeTab="service"
          showMobileSidebar={showMobileSidebar}
          closeMobileSidebar={() => setShowMobileSidebar(false)}
        />

        <main className="flex-grow-1 p-3 p-sm-4 p-lg-5">
          <div className="detail-site bg-transparent" style={{ minHeight: "auto" }}>
            <div className="booking-main">
              <Link to={`/service-details/${service.id}`} className="detail-back">
                <ArrowLeft size={15} /> Back to service details
              </Link>

              {saved ? (
                <section className="booking-success">
                  <span className="booking-success-icon"><CheckCircle2 size={30} /></span>
                  <p className="detail-eyebrow">BOOKING REQUEST SAVED</p>
                  <h1>You&apos;re one step closer to great car care.</h1>
                  <p>
                    Your {service.name.toLowerCase()} appointment is saved. After the service is completed,
                    the next reminder will be calculated automatically.
                  </p>
                  <div>
                    <Link to="/my-bookings" className="detail-primary">
                      View my bookings <ArrowRight size={16} />
                    </Link>
                    <Link to="/" className="booking-secondary-link">Back to home</Link>
                  </div>
                </section>
              ) : (
                <>
                  <div className="booking-heading">
                    <p className="detail-eyebrow">BOOK A SERVICE</p>
                    <h1>Let&apos;s get your car taken care of.</h1>
                    <p>Choose the details now. We&apos;ll save a reminder for after the service is completed.</p>
                  </div>

                  <div className="booking-layout">
                    <aside className="booking-service-summary">
                      <img src={service.image} alt={service.alt} />
                      <div>
                        <span className="detail-eyebrow">YOUR SERVICE</span>
                        <h2>{service.name}</h2>
                        <p>{service.description}</p>
                        <span className="booking-price">Starting at {service.price}</span>
                      </div>
                      <div className="booking-summary-note">
                        <Clock3 size={16} />
                        <span>Usual duration: {service.duration}</span>
                      </div>
                    </aside>

                    <form className="booking-form" onSubmit={handleSubmit}>
                      <h2>Appointment details</h2>
                      <label htmlFor="booking-service">Service type</label>
                      <select
                        id="booking-service"
                        value={service.id}
                        onChange={(e) => {
                          const nextService = getServiceById(e.target.value)
                          const nextParams = new URLSearchParams(searchParams)
                          nextParams.set("serviceId", nextService.id)
                          setSearchParams(nextParams, { replace: true })
                          setReminderMonths(String(nextService.reminderMonths))
                        }}
                      >
                        {services.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} ({item.price})
                          </option>
                        ))}
                      </select>

                      <label htmlFor="booking-car">Your car</label>
                      <input
                        id="booking-car"
                        name="car"
                        defaultValue={prefilledCar}
                        placeholder="Example: Toyota Corolla 2020"
                        required
                      />

                      <div className="booking-form-row">
                        <div>
                          <label htmlFor="booking-date">Preferred date</label>
                          <input
                            id="booking-date"
                            name="date"
                            type="date"
                            min={getTomorrow()}
                            defaultValue={getTomorrow()}
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="booking-time">Preferred time</label>
                          <select id="booking-time" name="time" defaultValue="10:00 AM">
                            <option>9:00 AM</option>
                            <option>10:00 AM</option>
                            <option>12:00 PM</option>
                            <option>2:00 PM</option>
                            <option>4:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <label htmlFor="booking-provider">Choose a provider</label>
                      <select id="booking-provider" name="provider">
                        <option>AutoPro Care</option>
                        <option>Shine Auto Studio</option>
                        <option>RoadReady Garage</option>
                      </select>

                      <div className="booking-reminder-box">
                        <span className="detail-icon"><CalendarDays size={19} /></span>
                        <div>
                          <label htmlFor="reminder-months">Automatic follow-up reminder</label>
                          <p>We start counting after the service is marked completed.</p>
                          <select
                            id="reminder-months"
                            value={reminderMonths}
                            onChange={(event) => setReminderMonths(event.target.value)}
                          >
                            <option value="0">No reminder</option>
                            <option value="1">Remind me after 1 month</option>
                            <option value="2">Remind me after 2 months</option>
                            <option value="3">Remind me after 3 months</option>
                            <option value="6">Remind me after 6 months</option>
                            <option value="12">Remind me after 12 months</option>
                          </select>
                        </div>
                      </div>

                      {error && <p className="booking-error" role="alert">{error}</p>}
                      <p className="booking-privacy-note">
                        Suggested intervals are estimates. Follow your car manual or your service provider&apos;s advice.
                      </p>
                      <button className="detail-primary booking-submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Saving booking..." : "Save booking request"} <ArrowRight size={16} />
                      </button>
                    </form>
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
