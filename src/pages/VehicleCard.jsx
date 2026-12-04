function VehicleCard({ vehicle, onBookService, onEditVehicle }) {
    const isPrimary = vehicle.badge === "Primary vehicle"

    return (
        <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
            <img
                src={vehicle.imageUrl}
                alt={vehicle.title}
                className="w-100 rounded-3 object-fit-cover mb-3"
                style={{ height: "230px" }}
            />

            <div className="mb-2">
                <span
                    className={
                        isPrimary
                            ? "badge rounded-3 px-2 py-1 fw-semibold text-success bg-success-subtle"
                            : "badge rounded-3 px-2 py-1 fw-semibold text-success bg-success-subtle"
                    }
                >
                    {vehicle.badge}
                </span>
            </div>

            <h2 className="h4 fw-bold text-dark mb-1">{vehicle.title}</h2>

            <div className="small text-muted mb-3">
                {vehicle.plate} · {vehicle.color}
            </div>

            <div className="small text-secondary mb-4">
                <div>Mileage: {vehicle.mileage}</div>
                <div>Fuel: {vehicle.fuel} · {vehicle.transmission}</div>
                <div>Last serviced: {vehicle.lastServiced}</div>
            </div>

            <div className="row g-2 mt-auto">
                <div className="col-12 col-sm-6">
                    <button
                        type="button"
                        className="btn btn-success w-100 py-2 fw-semibold rounded-3"
                        onClick={() => { onBookService(vehicle) }}
                    >
                        Book service
                    </button>
                </div>

                <div className="col-12 col-sm-6">
                    <button
                        type="button"
                        className="btn btn-outline-secondary w-100 py-2 fw-semibold rounded-3 text-dark"
                        onClick={() => { onEditVehicle(vehicle) }}
                    >
                        Edit vehicle
                    </button>
                </div>
            </div>
        </div>
    )
}

export default VehicleCard