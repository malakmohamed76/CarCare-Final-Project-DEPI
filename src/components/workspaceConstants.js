import { useState, useEffect } from "react"

export const GREEN_PRIMARY = "#137a43"
export const GREEN_SOFT_BG = "#eaf7ef"
export const GREEN_SOFT_BORDER = "#c5e8d3"
export const BAR_LIGHT = "#b8e3c8"

export const PROVIDER_MENU_ITEMS = [
    { key: "overview", label: "Overview" },
    { key: "services", label: "My services" },
    { key: "requests", label: "Service requests" },
    { key: "profile", label: "Provider profile" }
]

export const ADMIN_MENU_ITEMS = [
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

export const INITIAL_PROVIDER_REQUESTS = [
    {
        id: 1,
        code: "#CC-2051",
        customerName: "Emma Davis",
        vehicle: "2021 Mazda CX-5",
        service: "Brake inspection",
        appointment: "Nov 14 · 9:00 AM",
        dateBucket: "This week",
        price: "$99",
        status: "Pending"
    },
    {
        id: 2,
        code: "#CC-2048",
        customerName: "Alex Morgan",
        vehicle: "2022 Toyota Camry",
        service: "Oil change",
        appointment: "Nov 14 · 10:00 AM",
        dateBucket: "Today",
        price: "$79",
        status: "Confirmed"
    },
    {
        id: 3,
        code: "#CC-2042",
        customerName: "Noah Williams",
        vehicle: "2020 Ford Escape",
        service: "Wheel alignment",
        appointment: "Nov 13 · 2:00 PM",
        dateBucket: "Today",
        price: "$89",
        status: "In progress"
    },
    {
        id: 4,
        code: "#CC-2036",
        customerName: "Olivia Brown",
        vehicle: "2023 Honda Accord",
        service: "Vehicle inspection",
        appointment: "Nov 12 · 4:00 PM",
        dateBucket: "This week",
        price: "$129",
        status: "Completed"
    }
]

export function getRequestStatusBadgeClass(status) {
    if (status === "Pending") {
        return "badge rounded-3 px-3 py-2 fw-semibold text-warning-emphasis bg-warning-subtle"
    }
    if (status === "Confirmed" || status === "Completed") {
        return "badge rounded-3 px-3 py-2 fw-semibold text-success bg-success-subtle"
    }
    if (status === "In progress") {
        return "badge rounded-3 px-3 py-2 fw-semibold text-success-emphasis bg-info-subtle"
    }
    return "badge rounded-3 px-3 py-2 fw-semibold text-danger bg-danger-subtle"
}

export function useTransientMessage() {
    const [statusMessage, setStatusMessage] = useState("")

    useEffect(() => {
        if (statusMessage === "") {
            return
        }
        const timer = setTimeout(() => {
            setStatusMessage("")
        }, 3000)
        return () => clearTimeout(timer)
    }, [statusMessage])

    return [statusMessage, setStatusMessage]
}
