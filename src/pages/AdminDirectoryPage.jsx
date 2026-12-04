import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import TopNavbar from "../components/TopNavbar"
import Sidebar from "../components/Sidebar"
import {
  createCategory,
  createProvider,
  deleteCategory as deleteCategoryApi,
  getCategories,
  getProviders,
  getUsers,
  updateCategory,
  updateProvider,
  updateUser,
} from "../services/api"

const config = {
  users: {
    title: "User management", description: "Manage customer accounts and access across Car Care.", add: "Add user", search: "Search name or email...", columns: ["User", "Email", "Joined", "Bookings", "Status"],
    seed: [
      { name: "Sarah Mitchell", email: "sarah.mitchell@email.com", joined: "Nov 18, 2026", info: "18", status: "Active" },
      { name: "James Carter", email: "james.carter@email.com", joined: "Nov 17, 2026", info: "12", status: "Active" },
      { name: "Emma Davis", email: "emma.davis@email.com", joined: "Nov 16, 2026", info: "08", status: "Active" },
      { name: "Noah Wilson", email: "noah.wilson@email.com", joined: "Nov 15, 2026", info: "06", status: "Suspended" },
      { name: "Olivia Brown", email: "olivia.brown@email.com", joined: "Nov 14, 2026", info: "04", status: "Active" },
    ], stats: [["Total users", "12,486", "↑ 12% this month"], ["Active users", "11,982", "96% of all users"], ["New this month", "842", "↑ 8% vs. last month"]]
  },
  providers: {
    title: "Service provider management", description: "Review applications and keep provider profiles up to date.", add: "Add provider", search: "Search provider or email...", columns: ["Provider", "Location", "Services", "Rating", "Status"],
    seed: [
      { name: "AutoPro Care", email: "Austin, TX", joined: "12 services", info: "4.9 ★", status: "Approved" },
      { name: "Greenline Auto", email: "Austin, TX", joined: "08 services", info: "4.8 ★", status: "Approved" },
      { name: "Precision Garage", email: "Round Rock, TX", joined: "10 services", info: "4.7 ★", status: "Approved" },
      { name: "Urban Auto Lab", email: "Austin, TX", joined: "06 services", info: "4.6 ★", status: "Pending" },
      { name: "Lakeview Motors", email: "Cedar Park, TX", joined: "04 services", info: "New", status: "Pending" },
    ], stats: [["Total providers", "256", "Across all locations"], ["Active providers", "248", "97% approval rate"], ["Pending review", "08", "Requires attention"]]
  }
}

const categorySeed = [
  ["Maintenance", "Oil changes, tune-ups and routine care", "24 services"], ["Detailing", "Interior and exterior cleaning", "18 services"],
  ["Tires & wheels", "Tire care, balancing and alignment", "16 services"], ["Repairs", "Mechanical repairs and diagnostics", "32 services"],
  ["Diagnostics", "Find and resolve vehicle issues", "12 services"], ["AC services", "Heating and air conditioning", "10 services"],
  ["Battery & electrical", "Battery, wiring and electrical care", "14 services"], ["Body & paint", "Bodywork, paint and cosmetic repairs", "09 services"],
]
const menuItems = [{ key: "overview", label: "Overview" }, { key: "users", label: "Users" }, { key: "providers", label: "Service providers" }, { key: "services", label: "Services" }, { key: "categories", label: "Categories" }, { key: "bookings", label: "Bookings" }, { key: "reviews", label: "Reviews" }, { key: "reports", label: "Reports & statistics" }, { key: "profile", label: "Profile & settings" }]

function AdminDirectoryPage({ section }) {
  const navigate = useNavigate()
  const current = config[section]
  const [records, setRecords] = useState(() => {
    if (section === "categories") return []
    try { return JSON.parse(localStorage.getItem(`car-care-${section}`)) || current.seed } catch { return current.seed }
  })
  const [categories, setCategories] = useState(() => {
    try { return JSON.parse(localStorage.getItem("car-care-categories")) || categorySeed } catch { return categorySeed }
  })
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("All")
  const [notice, setNotice] = useState("")
  const [mobile, setMobile] = useState(false)
  const [categoryView, setCategoryView] = useState("All categories")

  useEffect(() => {
    if (section === "categories") {
      getCategories().then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data.map((cat) => ({
            id: cat.id,
            name: cat.name || "Category",
            description: cat.description || "",
            count: cat.services_count !== undefined ? `${cat.services_count} services` : (cat.count || "00 services"),
          })))
        }
      })
      return
    }

    if (section === "users") {
      getUsers().then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRecords(data.map((u) => ({
            id: u.id,
            name: u.name || "User",
            email: u.email || "—",
            joined: u.created_at ? new Date(u.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Nov 2026",
            info: String(u.bookings_count ?? "00").padStart(2, "0"),
            status: u.status || "Active",
          })))
        }
      })
    } else if (section === "providers") {
      getProviders().then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRecords(data.map((p) => ({
            id: p.id,
            name: p.name || "Provider",
            email: p.location || p.email || "Austin, TX",
            joined: `${String(p.services_count ?? 0).padStart(2, "0")} services`,
            info: p.rating ? `${p.rating} ★` : "New",
            status: p.status || "Pending",
          })))
        }
      })
    }
  }, [section])
  const filtered = useMemo(() => records.filter((row) => `${row.name} ${row.email} ${row.joined}`.toLowerCase().includes(query.toLowerCase()) && (filter === "All" || row.status === filter)), [records, query, filter])
  const stats = section === "categories" ? [["Total categories", String(categories.length).padStart(2, "0"), "Service categories"], ["Total services", "684", "Across all categories"], ["Active categories", String(categories.length).padStart(2, "0"), "Available to customers"]] : current.stats

  const normalizedCategories = categories.map((item) =>
    Array.isArray(item)
      ? { id: undefined, name: item[0], description: item[1], count: item[2] }
      : item
  )

  function saveRows(next) { setRecords(next); localStorage.setItem(`car-care-${section}`, JSON.stringify(next)) }
  function saveCategories(next) { setCategories(next); localStorage.setItem("car-care-categories", JSON.stringify(next)) }
  function addRecord() {
    if (section === "categories") {
      const name = window.prompt("Category name")?.trim()
      if (!name) return
      const description = window.prompt("Short description")?.trim() || "New service category"
      const next = [...normalizedCategories, { name, description, count: "00 services" }]
      saveCategories(next)
      setNotice(`${name} added`)
      createCategory({ name, description, services_count: 0 }).catch((err) => {
        console.warn("Category saved locally (Xano sync skipped):", err?.message || err)
      })
      return
    }
    const name = window.prompt(section === "users" ? "Customer name" : "Provider name")?.trim()
    if (!name) return
    const email = window.prompt(section === "users" ? "Email address" : "Location")?.trim() || "—"
    const row = section === "users" ? { name, email, joined: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), info: "00", status: "Active" } : { name, email, joined: "00 services", info: "New", status: "Pending" }
    saveRows([row, ...records]); setNotice(`${name} added`)
    if (section === "providers") {
      createProvider({ name, location: email, services_count: 0, status: "Pending" }).catch((err) => {
        console.warn("Provider saved locally (Xano sync skipped):", err?.message || err)
      })
    }
  }
  function editCategory(index) {
    const item = normalizedCategories[index]
    const name = window.prompt("Category name", item.name)?.trim()
    if (!name) return
    const description = window.prompt("Short description", item.description)?.trim() || item.description
    const next = normalizedCategories.map((row, i) => i === index ? { ...row, name, description } : row)
    saveCategories(next)
    setNotice(`${name} updated`)
    if (item.id) {
      updateCategory(item.id, { name, description }).catch((err) => {
        console.warn("Category updated locally (Xano sync skipped):", err?.message || err)
      })
    }
  }
  function toggleStatus(index) {
    const row = filtered[index]
    const status = section === "users" ? (row.status === "Active" ? "Suspended" : "Active") : (row.status === "Approved" ? "Pending" : "Approved")
    saveRows(records.map((item) => item === row ? { ...item, status } : item)); setNotice(`${row.name}: ${status}`)
    if (row.id) {
      const apiCall = section === "users" ? updateUser(row.id, { status }) : updateProvider(row.id, { status })
      apiCall.catch((err) => {
        console.warn("Status updated locally (Xano sync skipped):", err?.message || err)
      })
    }
  }
  function deleteCategory(index) {
    const item = normalizedCategories[index]
    if (!window.confirm(`Remove ${item.name}?`)) return
    saveCategories(normalizedCategories.filter((_, i) => i !== index))
    setNotice(`${item.name} removed`)
    if (item.id) {
      deleteCategoryApi(item.id).catch((err) => {
        console.warn("Category deleted locally (Xano sync skipped):", err?.message || err)
      })
    }
  }
  return <div className="d-flex flex-column min-vh-100 bg-light">
    <TopNavbar workspaceTitle="Admin workspace" userName="Alex Morgan" avatarUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop" onLogoClick={() => navigate("/")} onToggleSidebar={() => setMobile(!mobile)} onNotificationClick={() => setNotice("No new notifications")} />
    <div className="d-flex flex-grow-1"><Sidebar sectionTitle="ADMIN WORKSPACE" menuItems={menuItems} activeTab={section} changeTab={(key) => { if (key === "users") navigate("/user-management"); else if (key === "providers") navigate("/service-provider-management"); else if (key === "categories") navigate("/category-management"); else if (key === "bookings") navigate("/booking-management"); else if (key === "reviews") navigate("/reviews-management"); else if (key === "profile") navigate("/profile-settings") }} onLogout={() => setNotice("Logged out")} onHelpClick={() => setNotice("Help center opened")} showMobileSidebar={mobile} closeMobileSidebar={() => setMobile(false)} />
      <main className="flex-grow-1 p-3 p-sm-4 p-lg-5"><div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4"><div><h1 className="h2 fw-bold mb-1">{current?.title || "Category management"}</h1><p className="text-muted small mb-0">{current?.description || "Organize the services customers can book."}</p></div><button className="btn btn-success px-3 py-2 fw-semibold rounded-3" onClick={addRecord}>＋ {section === "categories" ? "Add category" : current.add}</button></div>
        {notice && <div className="alert alert-success py-2 px-3 small" role="status">{notice}<button className="btn-close float-end" aria-label="Dismiss" onClick={() => setNotice("")} /></div>}
        <div className="row g-3 mb-4">{stats.map(([label, value, note]) => <div className="col-12 col-sm-6 col-xl-4" key={label}><div className="card border rounded-4 p-3 p-md-4 bg-white h-100"><div className="small text-secondary mb-2">{label}</div><div className="h2 fw-bold text-dark mb-2">{value}</div><div className="small text-success">{note}</div></div></div>)}</div>
        {section === "categories" ? <><div className="d-flex flex-wrap gap-2 align-items-center mb-3">{["All categories", "Active", "Popular"].map((tab) => <button key={tab} className={`btn btn-sm rounded-3 ${categoryView === tab ? "btn-success" : "btn-outline-secondary"}`} onClick={() => setCategoryView(tab)}>{tab}</button>)}</div><div className="row g-3">{normalizedCategories.map((cat, index) => ({ ...cat, index })).filter((item) => categoryView !== "Popular" || Number.parseInt(item.count, 10) >= 14).map(({ name, description, count, index }) => <div className="col-12 col-md-6 col-xl-4" key={`${name}-${index}`}><article className="card border rounded-4 p-3 p-md-4 bg-white h-100"><div className="d-flex justify-content-between align-items-start"><div><span className="badge bg-success-subtle text-success mb-3">Active</span><h2 className="h5 fw-bold mb-2">{name}</h2></div><button className="btn btn-sm btn-outline-secondary" onClick={() => editCategory(index)}>Edit</button></div><p className="small text-muted mb-3">{description}</p><div className="d-flex justify-content-between align-items-center border-top pt-3"><span className="small text-success fw-semibold">{count}</span><button className="btn btn-link btn-sm text-danger text-decoration-none p-0" onClick={() => deleteCategory(index)}>Remove</button></div></article></div>)}</div></> : <><div className="row g-3 mb-3"><div className="col-12 col-md-8"><label className="form-label small fw-medium">Search</label><input className="form-control bg-white rounded-3 py-2" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={current.search} /></div><div className="col-12 col-md-4"><label className="form-label small fw-medium">Status</label><select className="form-select bg-white rounded-3 py-2" value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option>{(section === "users" ? ["Active", "Suspended"] : ["Approved", "Pending"]).map((x) => <option key={x}>{x}</option>)}</select></div></div><div className="card border rounded-4 p-3 p-md-4 bg-white"><h2 className="h5 fw-bold mb-3">{section === "users" ? "All users" : "Provider directory"}</h2><div className="table-responsive"><table className="table align-middle mb-2"><thead className="table-light"><tr>{current.columns.map((x) => <th className="small text-secondary py-3" key={x}>{x}</th>)}<th className="text-end small text-secondary">Action</th></tr></thead><tbody>{filtered.map((row, index) => <tr key={`${row.name}-${index}`}><td className="py-3 fw-semibold">{row.name}</td><td className="text-secondary small">{row.email}</td><td className="text-secondary small">{row.joined}</td><td className="text-secondary small">{row.info}</td><td><span className={`badge rounded-3 px-2 py-2 ${row.status === "Pending" || row.status === "Suspended" ? "bg-warning-subtle text-warning-emphasis" : "bg-success-subtle text-success"}`}>{row.status}</span></td><td className="text-end"><button className="btn btn-outline-secondary btn-sm rounded-3" onClick={() => toggleStatus(index)}>{section === "users" ? (row.status === "Active" ? "Suspend" : "Activate") : (row.status === "Approved" ? "Review" : "Approve")}</button></td></tr>)}</tbody></table>{filtered.length === 0 && <p className="text-center text-muted py-4 mb-0">No matching records.</p>}<div className="small text-muted pt-2">Showing {filtered.length} record{filtered.length === 1 ? "" : "s"}</div></div></div></>}
      </main></div></div>
}
export default AdminDirectoryPage
