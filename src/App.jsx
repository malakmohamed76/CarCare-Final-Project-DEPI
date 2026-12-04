import { useState } from "react"
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import { profileContext } from "./contexts/profileContext"
import { getDemoUser } from "./data/bookingStore"
import RequireAuth from "./components/RequireAuth"
import HomePage from "./pages/HomePage"
import Login from "./pages/auth/login"
import ServiceDetailsPage from "./pages/ServiceDetailsPage"
import ServiceProviderDetailsPage from "./pages/ServiceProviderDetailsPage"
import ProfileSettingsPage from "./pages/ProfileSettingsPage"
import ReviewsManagementPage from "./pages/ReviewsManagementPage"
import BookingManagementPage from "./pages/BookingManagementPage"
import MyVehiclesPage from "./pages/MyVehiclesPage"
import MyBookingsPage from "./pages/MyBookingsPage"
import AdminDirectoryPage from "./pages/AdminDirectoryPage"
import BookingDetailsPage from "./pages/BookingDetailsPage"
import ServiceRequestsPage from "./pages/ServiceRequestsPage"
import ProviderOverviewPage from "./pages/ProviderOverviewPage"
import ReportsStatisticsPage from "./pages/ReportsStatisticsPage"
import BookServicePage from "./pages/BookServicePage"
import MyServicesPage from "./pages/MyServicesPage"
import ServiceManagementPage from "./pages/ServiceManagementPage"

const routes = createBrowserRouter([
    { path: "/", element: <HomePage /> },
    { path: "/services", element: <HomePage /> },
    { path: "/login", element: <Login initialMode="login" /> },
    { path: "/register", element: <Login initialMode="register" /> },
    { path: "/service-details", element: <ServiceDetailsPage /> },
    { path: "/service-details/:serviceId", element: <ServiceDetailsPage /> },
    { path: "/service-provider-details", element: <ServiceProviderDetailsPage /> },
    {
        path: "/book-service",
        element: (
            <RequireAuth allowedRoles={["customer"]}>
                <BookServicePage />
            </RequireAuth>
        ),
    },
    {
        path: "/profile-settings",
        element: (
            <RequireAuth allowedRoles={["customer", "provider", "admin"]}>
                <ProfileSettingsPage />
            </RequireAuth>
        ),
    },
    {
        path: "/my-vehicles",
        element: (
            <RequireAuth allowedRoles={["customer"]}>
                <MyVehiclesPage />
            </RequireAuth>
        ),
    },
    {
        path: "/my-bookings",
        element: (
            <RequireAuth allowedRoles={["customer"]}>
                <MyBookingsPage />
            </RequireAuth>
        ),
    },
    {
        path: "/booking-details",
        element: (
            <RequireAuth allowedRoles={["customer"]}>
                <BookingDetailsPage />
            </RequireAuth>
        ),
    },
    {
        path: "/provider",
        element: <Navigate to="/provider-overview" replace />,
    },
    {
        path: "/provider-overview",
        element: (
            <RequireAuth allowedRoles={["provider"]}>
                <ProviderOverviewPage />
            </RequireAuth>
        ),
    },
    {
        path: "/provider-services",
        element: (
            <RequireAuth allowedRoles={["provider"]}>
                <MyServicesPage />
            </RequireAuth>
        ),
    },
    {
        path: "/service-requests",
        element: (
            <RequireAuth allowedRoles={["provider"]}>
                <ServiceRequestsPage />
            </RequireAuth>
        ),
    },
    {
        path: "/admin",
        element: <Navigate to="/reports-statistics" replace />,
    },
    {
        path: "/reports-statistics",
        element: (
            <RequireAuth allowedRoles={["admin"]}>
                <ReportsStatisticsPage />
            </RequireAuth>
        ),
    },
    {
        path: "/reviews-management",
        element: (
            <RequireAuth allowedRoles={["admin"]}>
                <ReviewsManagementPage />
            </RequireAuth>
        ),
    },
    {
        path: "/booking-management",
        element: (
            <RequireAuth allowedRoles={["admin"]}>
                <BookingManagementPage />
            </RequireAuth>
        ),
    },
    {
        path: "/service-management",
        element: (
            <RequireAuth allowedRoles={["admin"]}>
                <ServiceManagementPage />
            </RequireAuth>
        ),
    },
    {
        path: "/user-management",
        element: (
            <RequireAuth allowedRoles={["admin"]}>
                <AdminDirectoryPage key="users" section="users" />
            </RequireAuth>
        ),
    },
    {
        path: "/category-management",
        element: (
            <RequireAuth allowedRoles={["admin"]}>
                <AdminDirectoryPage key="categories" section="categories" />
            </RequireAuth>
        ),
    },
    {
        path: "/service-provider-management",
        element: (
            <RequireAuth allowedRoles={["admin"]}>
                <AdminDirectoryPage key="providers" section="providers" />
            </RequireAuth>
        ),
    },
    { path: "*", element: <Navigate to="/" replace /> },
])

function App() {
    const initialUser = getDemoUser()
    const initialNameParts = (initialUser?.name || "Alex Morgan").trim().split(/\s+/)

    const [avatarUrl, setAvatarUrl] = useState(
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop"
    )
    const [firstName, setFirstName] = useState(initialNameParts[0] || "Alex")
    const [lastName, setLastName] = useState(initialNameParts.slice(1).join(" ") || (initialUser ? "" : "Morgan"))
    const [email, setEmail] = useState(initialUser?.email || "alex.morgan@email.com")
    const [phone, setPhone] = useState("(512) 555-0196")
    const [address, setAddress] = useState("2842 Barton Hills Dr, Austin, TX 78704")
    const [currentPassword, setCurrentPassword] = useState("••••••••••••")
    const [newPassword, setNewPassword] = useState("")
    const [emailConfirmations, setEmailConfirmations] = useState(true)
    const [appointmentReminders, setAppointmentReminders] = useState(true)
    const [offersAndTips, setOffersAndTips] = useState(false)
    const [language, setLanguage] = useState("English (US)")

    const sharedProfileData = {
        avatarUrl, setAvatarUrl, firstName, setFirstName, lastName, setLastName,
        email, setEmail, phone, setPhone, address, setAddress,
        currentPassword, setCurrentPassword, newPassword, setNewPassword,
        emailConfirmations, setEmailConfirmations, appointmentReminders, setAppointmentReminders,
        offersAndTips, setOffersAndTips, language, setLanguage, memberSince: "January 2026"
    }

    return (
        <profileContext.Provider value={sharedProfileData}>
            <RouterProvider router={routes} />
        </profileContext.Provider>
    )
}

export default App
