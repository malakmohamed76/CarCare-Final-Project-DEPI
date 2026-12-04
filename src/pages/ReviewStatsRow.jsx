function ReviewStatsRow({ totalReviews, averageRating, flaggedCount, publishedRate }) {
    return (
        <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6 col-xl-3">
                <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                    <div className="small text-secondary mb-2">Total reviews</div>
                    <div className="h2 fw-bold text-dark mb-2">{totalReviews}</div>
                    <div className="small text-success">From verified bookings</div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                    <div className="small text-secondary mb-2">Average rating</div>
                    <div className="h2 fw-bold text-dark mb-2">{averageRating}</div>
                    <div className="small text-success">Across all providers</div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                    <div className="small text-secondary mb-2">Flagged for review</div>
                    <div className="h2 fw-bold text-dark mb-2">{flaggedCount}</div>
                    <div className="small text-success">Awaiting moderation</div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                    <div className="small text-secondary mb-2">Published reviews</div>
                    <div className="h2 fw-bold text-dark mb-2">{publishedRate}</div>
                    <div className="small text-success">Authentic customer feedback</div>
                </div>
            </div>
        </div>
    )
}

export default ReviewStatsRow