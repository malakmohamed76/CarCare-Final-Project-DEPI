const BASE_URL = import.meta.env.VITE_XANO_API_URL || "https://x8ki-letl-twmt.n7.xano.io/api:kb3EVIU9"

function getAuthHeaders(includeAuth = true) {
    const token = includeAuth ? localStorage.getItem("xano_auth_token") : null
    return {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
}

async function request(path, { method = "GET", body, auth = true, returnNullOnError = false } = {}) {
    try {
        const res = await fetch(`${BASE_URL}${path}`, {
            method,
            headers: getAuthHeaders(auth),
            ...(body !== undefined ? { body: JSON.stringify(body) } : {})
        })
        const text = await res.text()
        const data = text ? JSON.parse(text) : null
        if (!res.ok) {
            if (res.status === 401 && auth) {
                localStorage.removeItem("xano_auth_token")
                localStorage.removeItem("carCareDemoUser")
            }
            throw new Error(data?.message || `Request failed (${res.status})`)
        }
        return data
    } catch (err) {
        console.error(`API error [${method} ${path}]:`, err)
        if (returnNullOnError) return null
        throw err
    }
}

// ---------------- AUTH ----------------
export async function loginUser(email, password) {
    const data = await request("/auth/login", {
        method: "POST",
        body: { email, password },
        auth: false
    })
    if (data?.authToken) {
        localStorage.setItem("xano_auth_token", data.authToken)
    }
    return data
}

export async function signupUser(name, email, password, role = "customer") {
    const data = await request("/auth/signup", {
        method: "POST",
        body: { name, email, password, role },
        auth: false
    })
    if (data?.authToken) {
        localStorage.setItem("xano_auth_token", data.authToken)
    }
    return data
}

export function getMe() {
    return request("/auth/me", { returnNullOnError: true })
}

// ---------------- SERVICES ----------------
export function getServices() {
    return request("/services", { returnNullOnError: true })
}

export function createService(serviceData) {
    return request("/services", { method: "POST", body: serviceData })
}

export function updateService(id, serviceData) {
    return request(`/services/${id}`, { method: "PATCH", body: serviceData })
}

export function deleteService(id) {
    return request(`/services/${id}`, { method: "DELETE" })
}

// ---------------- VEHICLES ----------------
export function getVehicles() {
    return request("/vehicles", { returnNullOnError: true })
}

export function createVehicle(vehicleData) {
    return request("/vehicles", { method: "POST", body: vehicleData })
}

export function updateVehicle(id, vehicleData) {
    return request(`/vehicles/${id}`, { method: "PATCH", body: vehicleData })
}

export function deleteVehicle(id) {
    return request(`/vehicles/${id}`, { method: "DELETE" })
}

// ---------------- BOOKINGS ----------------
export function getBookings() {
    return request("/bookings", { returnNullOnError: true })
}

export function createBooking(bookingData) {
    return request("/bookings", { method: "POST", body: bookingData })
}

export function updateBooking(id, bookingData) {
    return request(`/bookings/${id}`, { method: "PATCH", body: bookingData })
}

export function deleteBooking(id) {
    return request(`/bookings/${id}`, { method: "DELETE" })
}

// ---------------- REVIEWS ----------------
export function getReviews() {
    return request("/reviews", { returnNullOnError: true })
}

export function createReview(reviewData) {
    return request("/reviews", { method: "POST", body: reviewData })
}

export function updateReview(id, reviewData) {
    return request(`/reviews/${id}`, { method: "PATCH", body: reviewData })
}

// ---------------- CATEGORIES ----------------
export function getCategories() {
    return request("/categories", { returnNullOnError: true })
}

export function createCategory(categoryData) {
    return request("/categories", { method: "POST", body: categoryData })
}

export function updateCategory(id, categoryData) {
    return request(`/categories/${id}`, { method: "PATCH", body: categoryData })
}

export function deleteCategory(id) {
    return request(`/categories/${id}`, { method: "DELETE" })
}

// ---------------- USERS & PROVIDERS (ADMIN) ----------------
export function getUsers() {
    return request("/users", { returnNullOnError: true })
}

export function updateUser(id, userData) {
    return request(`/users/${id}`, { method: "PATCH", body: userData })
}

export function getProviders() {
    return request("/providers", { returnNullOnError: true })
}

export function createProvider(providerData) {
    return request("/providers", { method: "POST", body: providerData })
}

export function updateProvider(id, providerData) {
    return request(`/providers/${id}`, { method: "PATCH", body: providerData })
}
