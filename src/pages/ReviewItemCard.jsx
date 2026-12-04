function ReviewItemCard({ review, onModerate, onViewProvider }) {
    const stars = [1, 2, 3, 4, 5]

    return (
        <div className="card border rounded-4 p-3 p-md-4 bg-white mb-3">
            <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <div>
                    <div className="fw-bold text-dark fs-6">
                        {review.customerName} · {review.providerName}
                    </div>
                    <div className="small text-muted">
                        {review.date} · {review.bookingType}
                    </div>
                </div>

                {review.status === "Published" ? (
                    <span className="badge rounded-3 px-3 py-2 fw-semibold text-success bg-success-subtle">
                        Published
                    </span>
                ) : (
                    <span className="badge rounded-3 px-3 py-2 fw-semibold text-warning-emphasis bg-warning-subtle">
                        Flagged
                    </span>
                )}
            </div>

            <div className="mb-2" aria-label={`Rating: ${review.rating} out of 5`}>
                {stars.map((starNum) => (
                    <span
                        key={starNum}
                        className={starNum <= review.rating ? "text-success me-1" : "text-secondary opacity-25 me-1"}
                        style={{ fontSize: "15px" }}
                    >
                        ★
                    </span>
                ))}
            </div>

            <p className="text-secondary small mb-3">{review.comment}</p>

            <div className="row g-2 g-md-3">
                <div className="col-12 col-md-6">
                    <button
                        type="button"
                        className="btn btn-outline-secondary w-100 py-2 fw-semibold small rounded-3 text-dark"
                        onClick={() => { onModerate(review.id) }}
                    >
                        Review & moderate
                    </button>
                </div>

                <div className="col-12 col-md-6">
                    <button
                        type="button"
                        className="btn btn-outline-secondary w-100 py-2 fw-semibold small rounded-3 text-dark"
                        onClick={() => { onViewProvider(review.providerName) }}
                    >
                        View provider
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ReviewItemCard
