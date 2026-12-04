function SecuritySettingsCard({
    currentPassword,
    newPassword,
    emailConfirmations,
    appointmentReminders,
    offersAndTips,
    language,
    memberSince,
    setCurrentPassword,
    setNewPassword,
    setEmailConfirmations,
    setAppointmentReminders,
    setOffersAndTips,
    setLanguage,
    onUpdatePassword,
    onLogout
}) {
    return (
        <div className="card border rounded-4 p-4 bg-white">
            <h2 className="h5 fw-bold mb-3">Security</h2>

            <div className="mb-3">
                <label htmlFor="currentPassword" className="form-label small text-secondary">
                    Current password
                </label>
                <input
                    id="currentPassword"
                    type="password"
                    className="form-control rounded-3"
                    value={currentPassword}
                    onChange={(e) => { setCurrentPassword(e.target.value) }}
                />
            </div>

            <div className="mb-3">
                <label htmlFor="newPassword" className="form-label small text-secondary">
                    New password
                </label>
                <input
                    id="newPassword"
                    type="password"
                    className="form-control rounded-3"
                    placeholder="Enter a new password"
                    value={newPassword}
                    onChange={(e) => { setNewPassword(e.target.value) }}
                />
            </div>

            <div className="mb-4">
                <button
                    type="button"
                    className="btn btn-outline-secondary w-100 py-2 fw-semibold rounded-3"
                    onClick={() => { onUpdatePassword() }}
                >
                    Update password
                </button>
            </div>

            <h2 className="h5 fw-bold mb-3">Notifications</h2>

            <div className="form-check mb-2">
                <input
                    id="emailConfirmations"
                    type="checkbox"
                    className="form-check-input"
                    checked={emailConfirmations}
                    onChange={(e) => { setEmailConfirmations(e.target.checked) }}
                />
                <label htmlFor="emailConfirmations" className="form-check-label small text-secondary">
                    Email booking confirmations
                </label>
            </div>

            <div className="form-check mb-2">
                <input
                    id="appointmentReminders"
                    type="checkbox"
                    className="form-check-input"
                    checked={appointmentReminders}
                    onChange={(e) => { setAppointmentReminders(e.target.checked) }}
                />
                <label htmlFor="appointmentReminders" className="form-check-label small text-secondary">
                    Appointment reminders
                </label>
            </div>

            <div className="form-check mb-4">
                <input
                    id="offersAndTips"
                    type="checkbox"
                    className="form-check-input"
                    checked={offersAndTips}
                    onChange={(e) => { setOffersAndTips(e.target.checked) }}
                />
                <label htmlFor="offersAndTips" className="form-check-label small text-secondary">
                    Offers and car care tips
                </label>
            </div>

            <div className="mb-4">
                <label htmlFor="language" className="form-label small text-secondary">
                    Preferred language
                </label>
                <select
                    id="language"
                    className="form-select rounded-3"
                    value={language}
                    onChange={(e) => { setLanguage(e.target.value) }}
                >
                    <option value="English (US)">English (US)</option>
                    <option value="English (UK)">English (UK)</option>
                    <option value="Arabic">Arabic</option>
                </select>
            </div>

            <h2 className="h5 fw-bold mb-2">Account</h2>

            <div className="mb-2">
                <button
                    type="button"
                    className="btn btn-outline-secondary w-100 py-2 fw-semibold text-start rounded-3"
                    onClick={() => { onLogout() }}
                >
                    Log out
                </button>
            </div>

            <div className="small text-muted">
                Member since {memberSince}
            </div>
        </div>
    )
}

export default SecuritySettingsCard