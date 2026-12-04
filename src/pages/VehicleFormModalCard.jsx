function VehicleFormModalCard({
    mode,
    title,
    setTitle,
    plate,
    setPlate,
    color,
    setColor,
    mileage,
    setMileage,
    fuel,
    setFuel,
    transmission,
    setTransmission,
    lastServiced,
    setLastServiced,
    badge,
    setBadge,
    imageUrl,
    setImageUrl,
    onSave,
    onCancel
}) {
    return (
        <div className="card border rounded-4 p-4 bg-white mb-4">
            <h2 className="h5 fw-bold text-dark mb-3">
                {mode === "edit" ? "Edit vehicle" : "Add new vehicle"}
            </h2>

            <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                    <label htmlFor="vehTitle" className="form-label small text-secondary">
                        Vehicle name & model
                    </label>
                    <input
                        id="vehTitle"
                        type="text"
                        className="form-control rounded-3"
                        placeholder="e.g. 2022 Toyota Camry"
                        value={title}
                        onChange={(e) => { setTitle(e.target.value) }}
                    />
                </div>

                <div className="col-12 col-md-6">
                    <label htmlFor="vehPlate" className="form-label small text-secondary">
                        Plate number
                    </label>
                    <input
                        id="vehPlate"
                        type="text"
                        className="form-control rounded-3"
                        placeholder="e.g. TX · ABC-4821"
                        value={plate}
                        onChange={(e) => { setPlate(e.target.value) }}
                    />
                </div>
            </div>

            <div className="row g-3 mb-3">
                <div className="col-12 col-md-4">
                    <label htmlFor="vehColor" className="form-label small text-secondary">
                        Color
                    </label>
                    <input
                        id="vehColor"
                        type="text"
                        className="form-control rounded-3"
                        value={color}
                        onChange={(e) => { setColor(e.target.value) }}
                    />
                </div>

                <div className="col-12 col-md-4">
                    <label htmlFor="vehMileage" className="form-label small text-secondary">
                        Mileage
                    </label>
                    <input
                        id="vehMileage"
                        type="text"
                        className="form-control rounded-3"
                        value={mileage}
                        onChange={(e) => { setMileage(e.target.value) }}
                    />
                </div>

                <div className="col-12 col-md-4">
                    <label htmlFor="vehBadge" className="form-label small text-secondary">
                        Status tag
                    </label>
                    <select
                        id="vehBadge"
                        className="form-select rounded-3"
                        value={badge}
                        onChange={(e) => { setBadge(e.target.value) }}
                    >
                        <option value="Primary vehicle">Primary vehicle</option>
                        <option value="Service up to date">Service up to date</option>
                    </select>
                </div>
            </div>

            <div className="row g-3 mb-3">
                <div className="col-12 col-md-4">
                    <label htmlFor="vehFuel" className="form-label small text-secondary">
                        Fuel
                    </label>
                    <input
                        id="vehFuel"
                        type="text"
                        className="form-control rounded-3"
                        value={fuel}
                        onChange={(e) => { setFuel(e.target.value) }}
                    />
                </div>

                <div className="col-12 col-md-4">
                    <label htmlFor="vehTransmission" className="form-label small text-secondary">
                        Transmission
                    </label>
                    <input
                        id="vehTransmission"
                        type="text"
                        className="form-control rounded-3"
                        value={transmission}
                        onChange={(e) => { setTransmission(e.target.value) }}
                    />
                </div>

                <div className="col-12 col-md-4">
                    <label htmlFor="vehLastServiced" className="form-label small text-secondary">
                        Last serviced
                    </label>
                    <input
                        id="vehLastServiced"
                        type="text"
                        className="form-control rounded-3"
                        value={lastServiced}
                        onChange={(e) => { setLastServiced(e.target.value) }}
                    />
                </div>
            </div>

            <div className="mb-4">
                <label htmlFor="vehImage" className="form-label small text-secondary">
                    Image URL
                </label>
                <input
                    id="vehImage"
                    type="text"
                    className="form-control rounded-3"
                    value={imageUrl}
                    onChange={(e) => { setImageUrl(e.target.value) }}
                />
            </div>

            <div className="d-flex flex-wrap gap-2">
                <button
                    type="button"
                    className="btn btn-success px-4 py-2 fw-semibold rounded-3"
                    onClick={() => { onSave() }}
                >
                    {mode === "edit" ? "Save changes" : "Add vehicle"}
                </button>

                <button
                    type="button"
                    className="btn btn-outline-secondary px-4 py-2 fw-semibold rounded-3 text-dark"
                    onClick={() => { onCancel() }}
                >
                    Cancel
                </button>
            </div>
        </div>
    )
}

export default VehicleFormModalCard