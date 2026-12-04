function BookingsTableCard({ bookings, totalBookingsLabel, onReviewBooking }) {
    function getStatusBadgeClass(status) {
        if (status === "Pending") {
            return "badge rounded-3 px-3 py-2 fw-semibold text-warning-emphasis bg-warning-subtle"
        }
        if (status === "Confirmed") {
            return "badge rounded-3 px-3 py-2 fw-semibold text-success bg-success-subtle"
        }
        if (status === "In progress") {
            return "badge rounded-3 px-3 py-2 fw-semibold text-success bg-success-subtle"
        }
        if (status === "Completed") {
            return "badge rounded-3 px-3 py-2 fw-semibold text-success bg-success-subtle"
        }
        return "badge rounded-3 px-3 py-2 fw-semibold text-danger bg-danger-subtle"
    }

    return (
        <div className="card border rounded-4 p-3 p-md-4 bg-white mb-4">
            <h2 className="h5 fw-bold text-dark mb-3">All platform bookings</h2>

            <div className="table-responsive">
                <table className="table align-middle mb-3">
                    <thead className="table-light">
                        <tr className="small text-secondary">
                            <th className="py-3 fw-semibold">Booking / customer</th>
                            <th className="py-3 fw-semibold">Service</th>
                            <th className="py-3 fw-semibold">Provider</th>
                            <th className="py-3 fw-semibold">Date</th>
                            <th className="py-3 fw-semibold">Amount</th>
                            <th className="py-3 fw-semibold">Status</th>
                            <th className="py-3 fw-semibold text-end">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.length > 0 ? (
                            bookings.map((bk) => (
                                <tr key={bk.id} className="small">
                                    <td className="py-3 fw-bold text-dark text-nowrap">
                                        {bk.code} / {bk.customerName}
                                    </td>
                                    <td className="py-3 text-secondary text-nowrap">{bk.service}</td>
                                    <td className="py-3 text-secondary text-nowrap">{bk.provider}</td>
                                    <td className="py-3 text-secondary text-nowrap">{bk.date}</td>
                                    <td className="py-3 text-secondary text-nowrap">{bk.amount}</td>
                                    <td className="py-3 text-nowrap">
                                        <span className={getStatusBadgeClass(bk.status)}>
                                            {bk.status}
                                        </span>
                                    </td>
                                    <td className="py-3 text-end text-nowrap">
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary btn-sm px-3 py-2 fw-semibold rounded-3 text-dark"
                                            onClick={() => { onReviewBooking(bk) }}
                                        >
                                            Review →
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="py-4 text-center text-muted">
                                    No matching bookings found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="small text-muted">
                Showing {bookings.length} of {totalBookingsLabel} bookings
            </div>
        </div>
    )
}

export default BookingsTableCard