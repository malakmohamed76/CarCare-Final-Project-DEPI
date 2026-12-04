function PersonalInfoCard({
    firstName,
    lastName,
    email,
    phone,
    address,
    avatarUrl,
    setFirstName,
    setLastName,
    setEmail,
    setPhone,
    setAddress,
    onAvatarChange,
    onSavePersonal
}) {
    return (
        <div className="card border rounded-4 p-4 bg-white">
            <h2 className="h5 fw-bold mb-3">Personal information</h2>

            <div className="d-flex align-items-center gap-3 mb-4">
                <img
                    src={avatarUrl}
                    alt="Profile avatar"
                    className="rounded-circle object-fit-cover"
                    style={{ width: "76px", height: "76px" }}
                />
                <div>
                    <label
                        htmlFor="avatarInput"
                        className="btn btn-outline-secondary btn-sm rounded-3"
                    >
                        Change photo
                    </label>
                    <input
                        id="avatarInput"
                        type="file"
                        accept="image/*"
                        onChange={(e) => { onAvatarChange(e) }}
                        className="d-none"
                    />
                </div>
            </div>

            <div className="row g-3 mb-3">
                <div className="col-md-6">
                    <label htmlFor="firstName" className="form-label small text-secondary">
                        First name
                    </label>
                    <input
                        id="firstName"
                        type="text"
                        className="form-control rounded-3"
                        value={firstName}
                        onChange={(e) => { setFirstName(e.target.value) }}
                    />
                </div>

                <div className="col-md-6">
                    <label htmlFor="lastName" className="form-label small text-secondary">
                        Last name
                    </label>
                    <input
                        id="lastName"
                        type="text"
                        className="form-control rounded-3"
                        value={lastName}
                        onChange={(e) => { setLastName(e.target.value) }}
                    />
                </div>
            </div>

            <div className="mb-3">
                <label htmlFor="email" className="form-label small text-secondary">
                    Email address
                </label>
                <input
                    id="email"
                    type="email"
                    className="form-control rounded-3"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value) }}
                />
            </div>

            <div className="mb-3">
                <label htmlFor="phone" className="form-label small text-secondary">
                    Phone number
                </label>
                <input
                    id="phone"
                    type="text"
                    className="form-control rounded-3"
                    value={phone}
                    onChange={(e) => { setPhone(e.target.value) }}
                />
            </div>

            <div className="mb-4">
                <label htmlFor="address" className="form-label small text-secondary">
                    Address
                </label>
                <input
                    id="address"
                    type="text"
                    className="form-control rounded-3"
                    value={address}
                    onChange={(e) => { setAddress(e.target.value) }}
                />
            </div>

            <button
                type="button"
                className="btn btn-success w-100 py-2 fw-semibold rounded-3"
                onClick={() => { onSavePersonal() }}
            >
                Save personal information
            </button>
        </div>
    )
}

export default PersonalInfoCard