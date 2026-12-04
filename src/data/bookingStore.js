const USER_KEY = "carCareDemoUser"
const BOOKINGS_KEY = "carCareDemoBookings"
const AUTH_TOKEN_KEY = "xano_auth_token"
const VALID_ROLES = ["customer", "provider", "admin"]

export function normalizeRole(role) {
  return VALID_ROLES.includes(role) ? role : "customer"
}

export function getDefaultRouteForRole(role) {
  const normalized = normalizeRole(role)
  if (normalized === "provider") return "/provider-overview"
  if (normalized === "admin") return "/reports-statistics"
  return "/"
}

export function getWorkspaceRouteForRole(role) {
  const normalized = normalizeRole(role)
  if (normalized === "provider") return "/provider-overview"
  if (normalized === "admin") return "/reports-statistics"
  return "/my-bookings"
}

export function getDemoUser() {
  try {
    const user = JSON.parse(window.localStorage.getItem(USER_KEY) || "null")
    if (!user) return null

    return { ...user, role: normalizeRole(user.role) }
  } catch { return null }
}

export function saveDemoUser(user) {
  const normalizedUser = { ...user, role: normalizeRole(user?.role) }
  window.localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser))
  return normalizedUser
}

export function clearDemoUser() {
  window.localStorage.removeItem(USER_KEY)
  window.localStorage.removeItem(AUTH_TOKEN_KEY)
}

export function hasAuthToken() {
  return Boolean(window.localStorage.getItem(AUTH_TOKEN_KEY))
}

export function isAdminUser(user = getDemoUser()) {
  return user?.role === "admin"
}

export function createBookingId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return String(Date.now())
}

export function createBookingCode() {
  return `#CC-${Math.floor(1000 + Math.random() * 9000)}`
}

export function getSavedBookings() {
  try {
    const value = JSON.parse(window.localStorage.getItem(BOOKINGS_KEY) || "[]")
    return Array.isArray(value) ? value : []
  } catch { return [] }
}

export function saveBookings(bookings) {
  window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
}

export function addMonthsToDate(dateString, months) {
  if (!dateString || !months) return ""
  const [year, month, day] = dateString.split("-").map(Number)
  const target = new Date(year, month - 1 + Number(months), 1)
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  target.setDate(Math.min(day, lastDay))
  return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, "0")}-${String(target.getDate()).padStart(2, "0")}`
}

export function formatDate(dateString) {
  if (!dateString) return "Not scheduled"
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
}
