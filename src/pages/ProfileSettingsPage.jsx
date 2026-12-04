import { useState, useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { profileContext } from "../contexts/profileContext"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import { ADMIN_MENU_ITEMS, PROVIDER_MENU_ITEMS } from "../components/workspaceConstants"
import { clearDemoUser, getDemoUser } from "../data/bookingStore"
import PersonalInfoCard from "./PersonalInfoCard"
import SecuritySettingsCard from "./SecuritySettingsCard"

function ProfileSettingsPage() {
    const profile = useContext(profileContext)
    const navigate = useNavigate()
    const currentUser = getDemoUser()
    const userRole = currentUser?.role || "customer"

    const workspaceConfig = userRole === "provider"
        ? {
            workspaceTitle: "Provider workspace",
            sectionTitle: "PROVIDER WORKSPACE",
            menuItems: PROVIDER_MENU_ITEMS
        }
        : userRole === "admin"
            ? {
                workspaceTitle: "Admin workspace",
                sectionTitle: "ADMIN WORKSPACE",
                menuItems: ADMIN_MENU_ITEMS
            }
            : {
                workspaceTitle: "Customer workspace",
                sectionTitle: "CUSTOMER WORKSPACE",
                menuItems: undefined
            }

    const [activeTab, setActiveTab] = useState("profile")
    const [statusMessage, setStatusMessage] = useState("")
    const [showMobileSidebar, setShowMobileSidebar] = useState(false)

    useEffect(() => {
        if (statusMessage !== "") {
            const timer = setTimeout(() => {
                setStatusMessage("")
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [statusMessage])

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
        clearDemoUser()
        navigate("/login", { replace: true })
    }

    function handleHelpClick() {
        setStatusMessage("Help center opened")
    }

    const fullUserName = `${profile.firstName} ${profile.lastName}`.trim()

    return (
        <div className="d-flex flex-column min-vh-100 bg-light">
            <TopNavbar
                workspaceTitle={workspaceConfig.workspaceTitle}
                userName={fullUserName}
                avatarUrl={profile.avatarUrl}
                onNotificationClick={() => { setStatusMessage("Notifications checked") }}
                onLogoClick={() => { navigate("/") }}
                onToggleSidebar={() => { setShowMobileSidebar(!showMobileSidebar) }}
            />

            <div className="d-flex flex-grow-1">
                <Sidebar
                    sectionTitle={workspaceConfig.sectionTitle}
                    menuItems={workspaceConfig.menuItems}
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
                            <h1 className="h2 fw-bold mb-1">Profile & settings</h1>
                            <p className="text-muted small mb-0">
                                Your details, preferences and account security.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn btn-success px-3 py-2 fw-semibold rounded-3"
                            onClick={() => { handleSaveChanges() }}
                        >
                            Save changes
                        </button>
                    </div>

                    {statusMessage !== "" && (
                        <div className="alert alert-success py-2 px-3 small mb-4" role="alert">
                            {statusMessage}
                        </div>
                    )}

                    {activeTab === "profile" ? (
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
                                Click &quot;Profile &amp; settings&quot; on the sidebar to return.
                            </p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}

export default ProfileSettingsPage