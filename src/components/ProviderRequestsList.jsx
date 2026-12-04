import { getRequestStatusBadgeClass } from "./workspaceConstants"

function ProviderRequestsList({ items, onManage, emptyText = "No matching service requests found." }) {
    return (
        <>
            {items.length === 0 ? (
                <div className="d-md-none py-4 text-center text-muted small">{emptyText}</div>
            ) : (
                <div className="d-md-none">
                    {items.map((item, idx) => (
                        <div
                            key={item.id}
                            className={`py-3 ${idx < items.length - 1 ? "border-bottom" : ""}`}
                        >
                            <div className="fw-bold text-dark small">{item.code}</div>
                            <div className="fw-semibold text-dark small mb-2">{item.customerName}</div>
                            <div className="text-secondary small mb-1">{item.service}</div>
                            <div className="text-muted small mb-1">{item.appointment}</div>
                            <div className="text-dark small fw-medium mb-2">{item.price}</div>
                            <div className="mb-3">
                                <span className={getRequestStatusBadgeClass(item.status)}>
                                    {item.status}
                                </span>
                            </div>
                            <div className="d-grid">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary btn-sm bg-white px-3 py-2 fw-semibold rounded-3 text-dark text-start"
                                    onClick={() => { onManage(item) }}
                                >
                                    Manage request
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="table-responsive d-none d-md-block">
                <table className="table align-middle mb-0">
                    <thead className="table-light">
                        <tr className="small text-secondary">
                            <th className="py-3 fw-semibold">Booking / customer</th>
                            <th className="py-3 fw-semibold">Service</th>
                            <th className="py-3 fw-semibold">Appointment</th>
                            <th className="py-3 fw-semibold">Price</th>
                            <th className="py-3 fw-semibold">Status</th>
                            <th className="py-3 fw-semibold text-end">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.length > 0 ? (
                            items.map((item) => (
                                <tr key={item.id} className="small">
                                    <td className="py-3 text-nowrap">
                                        <div className="fw-bold text-dark">{item.code}</div>
                                        <div className="text-muted" style={{ fontSize: "12px" }}>
                                            {item.customerName}
                                        </div>
                                    </td>
                                    <td className="py-3 text-secondary text-nowrap">{item.service}</td>
                                    <td className="py-3 text-secondary text-nowrap">{item.appointment}</td>
                                    <td className="py-3 text-dark fw-medium text-nowrap">{item.price}</td>
                                    <td className="py-3 text-nowrap">
                                        <span className={getRequestStatusBadgeClass(item.status)}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="py-3 text-end text-nowrap">
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary btn-sm bg-white px-3 py-2 fw-semibold rounded-3 text-dark"
                                            onClick={() => { onManage(item) }}
                                        >
                                            Manage request
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="py-4 text-center text-muted">
                                    {emptyText}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default ProviderRequestsList
