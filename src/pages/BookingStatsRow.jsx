function BookingStatsRow({ totalThisMonth, upcomingCount, inProgressCount, completionRate }) {
    return (
        <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6 col-xl-3">
                <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                    <div className="small text-secondary mb-2">Total this month</div>
                    <div className="h2 fw-bold text-dark mb-2">{totalThisMonth}</div>
                    <div className="small text-success">↑ 16.4% vs. October</div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                    <div className="small text-secondary mb-2">Upcoming</div>
                    <div className="h2 fw-bold text-dark mb-2">{upcomingCount}</div>
                    <div className="small text-success">Appointments on the calendar</div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                    <div className="small text-secondary mb-2">In progress</div>
                    <div className="h2 fw-bold text-dark mb-2">{inProgressCount}</div>
                    <div className="small text-success">Services underway now</div>
                </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
                <div className="card border rounded-4 p-3 p-md-4 bg-white h-100">
                    <div className="small text-secondary mb-2">Completion rate</div>
                    <div className="h2 fw-bold text-dark mb-2">{completionRate}</div>
                    <div className="small text-success">↑ 2.1 percentage points</div>
                </div>
            </div>
        </div>
    )
}

export default BookingStatsRow