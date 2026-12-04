import { useState, useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import VehicleCard from "./VehicleCard"
import VehicleFormModalCard from "./VehicleFormModalCard"
import { getVehicles, createVehicle, updateVehicle } from "../services/api"

function MyVehiclesPage() {
    const profile = useContext(profileContext)
    const navigate = useNavigate()

    const initialVehicles = [
        {
            id: 1,
            badge: "Primary vehicle",
            title: "2022 Toyota Camry",
            plate: "TX · ABC-4821",
            color: "Silver",
            mileage: "28,450 miles",
            fuel: "Gasoline",
            transmission: "Automatic",
            lastServiced: "October 28, 2026",
            imageUrl: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=450&fit=crop"
        },
        {
            id: 2,
            badge: "Service up to date",
            title: "2020 Honda CR-V",
            plate: "TX · MGN-9023",
            color: "White",
            mileage: "42,180 miles",
            fuel: "Gasoline",
            transmission: "Automatic",
            lastServiced: "October 28, 2026",
            imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=450&fit=crop"
        }
    ]

    const [activeTab, setActiveTab] = useState("vehicles")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)
    const [statusMessage, setStatusMessage] = useState("")
    const [vehicles, setVehicles] = useState(initialVehicles)

    const [showForm, setShowForm] = useState(false)
    const [formMode, setFormMode] = useState("add")
    const [editingId, setEditingId] = useState(null)

    const [title, setTitle] = useState("")
    const [plate, setPlate] = useState("")
    const [color, setColor] = useState("Silver")
    const [mileage, setMileage] = useState("10,000 miles")
    const [fuel, setFuel] = useState("Gasoline")
    const [transmission, setTransmission] = useState("Automatic")
    const [lastServiced, setLastServiced] = useState("November 2026")
    const [badge, setBadge] = useState("Service up to date")
    const [imageUrl, setImageUrl] = useState(
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=450&fit=crop"
    )

    useEffect(() => {
        if (statusMessage !== "") {
            const timer = setTimeout(() => {
                setStatusMessage("")
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [statusMessage])

    useEffect(() => {
        async function loadVehicles() {
            const data = await getVehicles()
            if (data && Array.isArray(data) && data.length > 0) {
                const formatted = data.map((v, idx) => ({
                    id: v.id || idx + 1,
                    badge: idx === 0 ? "Primary vehicle" : "Service up to date",
                    title: v.title || "Vehicle",
                    plate: v.plate || "TX · 000-0000",
                    color: v.color || "Silver",
                    mileage: v.mileage || "0 miles",
                    fuel: "Gasoline",
                    transmission: "Automatic",
                    lastServiced: "November 2026",
                    imageUrl: v.image_url || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=450&fit=crop"
                }))
                setVehicles(formatted)
            }
        }
        loadVehicles()
    }, [])

    function resetFormFields() {
        setTitle("")
        setPlate("")
        setColor("Silver")
        setMileage("10,000 miles")
        setFuel("Gasoline")
        setTransmission("Automatic")
        setLastServiced("November 2026")
        setBadge("Service up to date")
        setImageUrl("https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=450&fit=crop")
        setEditingId(null)
    }

    function handleOpenAddVehicle() {
        resetFormFields()
        setFormMode("add")
        setShowForm(true)
    }

    function handleEditVehicle(vehicle) {
        setFormMode("edit")
        setEditingId(vehicle.id)
        setTitle(vehicle.title)
        setPlate(vehicle.plate)
        setColor(vehicle.color)
        setMileage(vehicle.mileage)
        setFuel(vehicle.fuel)
        setTransmission(vehicle.transmission)
        setLastServiced(vehicle.lastServiced)
        setBadge(vehicle.badge)
        setImageUrl(vehicle.imageUrl)
        setShowForm(true)
    }

    function handleSaveVehicle() {
        if (title.trim() === "") {
            setStatusMessage("Please enter a vehicle name")
            return
        }

        if (formMode === "edit" && editingId !== null) {
            const nextPayload = {
                title: title.trim(),
                plate: plate.trim(),
                color: color.trim(),
                mileage: mileage.trim(),
                fuel: fuel.trim(),
                transmission: transmission.trim(),
                last_serviced: lastServiced.trim(),
                badge,
                image_url: imageUrl.trim()
            }
            const updated = vehicles.map((veh) => {
                if (veh.id === editingId) {
                    return {
                        ...veh,
                        title: nextPayload.title,
                        plate: nextPayload.plate || veh.plate,
                        color: nextPayload.color || veh.color,
                        mileage: nextPayload.mileage || veh.mileage,
                        fuel: nextPayload.fuel || veh.fuel,
                        transmission: nextPayload.transmission || veh.transmission,
                        lastServiced: nextPayload.last_serviced || veh.lastServiced,
                        badge,
                        imageUrl: nextPayload.image_url || veh.imageUrl
                    }
                }
                return veh
            })
            setVehicles(updated)
            setStatusMessage(`Updated ${nextPayload.title}`)
            updateVehicle(editingId, nextPayload).catch((err) => {
                console.warn("Vehicle updated locally (Xano sync skipped):", err?.message || err)
            })
        } else {
            const newVehicle = {
                id: Date.now(),
                badge,
                title: title.trim(),
                plate: plate.trim() || "TX · NEW-1010",
                color: color.trim() || "Silver",
                mileage: mileage.trim() || "0 miles",
                fuel: fuel.trim() || "Gasoline",
                transmission: transmission.trim() || "Automatic",
                lastServiced: lastServiced.trim() || "November 2026",
                imageUrl: imageUrl.trim() || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=450&fit=crop"
            }
            setVehicles([...vehicles, newVehicle])
            setStatusMessage(`Adding ${newVehicle.title} to Xano...`)
            createVehicle({
                title: newVehicle.title,
                plate: newVehicle.plate,
                color: newVehicle.color,
                mileage: newVehicle.mileage,
                image_url: newVehicle.imageUrl
            }).then(() => {
                setStatusMessage(`Added ${newVehicle.title} to Xano!`)
            }).catch((err) => {
                console.error(err)
            })
        }

        setShowForm(false)
        resetFormFields()
    }

    function handleCancelForm() {
        setShowForm(false)
        resetFormFields()
    }

    function handleBookService(vehicle) {
        navigate(`/book-service?car=${encodeURIComponent(vehicle.title)}`)
    }

    function handleLogout() {
        setStatusMessage("Logged out")
    }

    function handleHelpClick() {
        setStatusMessage("Help center opened")
    }

    const fullUserName = `${profile?.firstName || "Alex"} ${profile?.lastName || "Morgan"}`.trim()
    const currentAvatar =
        profile?.avatarUrl ||
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop"

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <TopNavbar
                workspaceTitle="Customer workspace"
                userName={fullUserName}
                avatarUrl={currentAvatar}
                onNotificationClick={() => { setStatusMessage("Notifications checked") }}
                onLogoClick={() => { setActiveTab("overview") }}
                onToggleSidebar={() => { setShowMobileSidebar(!showMobileSidebar) }}
            />

            <div className="d-flex flex-grow-1">
                <Sidebar
                    activeTab={activeTab}
                    changeTab={(tab) => {
                        setActiveTab(tab)
                        if (tab === "profile") {
                            navigate("/profile-settings")
                        }
                    }}
                    onLogout={handleLogout}
                    onHelpClick={handleHelpClick}
                    showMobileSidebar={showMobileSidebar}
                    closeMobileSidebar={() => { setShowMobileSidebar(false) }}
                />

                <main className="flex-grow-1 p-3 p-sm-4 p-lg-5">
                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
                        <div>
                            <h1 className="h2 fw-bold mb-1">My vehicles</h1>
                            <p className="text-muted small mb-0">
                                Keep every car in your garage running at its best.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn btn-success px-3 py-2 fw-semibold rounded-3"
                            onClick={() => { handleOpenAddVehicle() }}
                        >
                            + Add vehicle
                        </button>
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    {showForm && (
                        <VehicleFormModalCard
                            mode={formMode}
                            title={title}
                            setTitle={setTitle}
                            plate={plate}
                            setPlate={setPlate}
                            color={color}
                            setColor={setColor}
                            mileage={mileage}
                            setMileage={setMileage}
                            fuel={fuel}
                            setFuel={setFuel}
                            transmission={transmission}
                            setTransmission={setTransmission}
                            lastServiced={lastServiced}
                            setLastServiced={setLastServiced}
                            badge={badge}
                            setBadge={setBadge}
                            imageUrl={imageUrl}
                            setImageUrl={setImageUrl}
                            onSave={handleSaveVehicle}
                            onCancel={handleCancelForm}
                        />
                    )}

                    <div className="row g-4">
                        {vehicles.map((veh) => (
                            <div key={veh.id} className="col-12 col-xl-6">
                                <VehicleCard
                                    vehicle={veh}
                                    onBookService={handleBookService}
                                    onEditVehicle={handleEditVehicle}
                                />
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default MyVehiclesPage