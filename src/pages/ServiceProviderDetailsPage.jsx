import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2, Clock3, MapPin, ShieldCheck, Star, Wrench } from "lucide-react"
import "./ServiceDetailsPage.css"
import { services } from "../data/services"
import { getDemoUser, getWorkspaceRouteForRole } from "../data/bookingStore"

const garageImage = "https://images.unsplash.com/photo-1646807284302-170c9505b2e7?auto=format&fit=crop&w=1400&q=85"

export default function ServiceProviderDetailsPage() {
  const currentUser = getDemoUser()
  const workspaceRoute = currentUser ? getWorkspaceRouteForRole(currentUser.role) : "/login"
  const authLabel = currentUser ? "My workspace" : "Log in"
  return <div className="detail-site">
    <header className="detail-header"><div className="detail-container detail-nav">
      <Link to="/" className="detail-logo"><span className="detail-logo-mark"><Wrench size={18} /></span>Car Care</Link>
      <nav><Link to="/">Home</Link><Link to="/service-details">Services</Link><a href="#provider-services">For providers</a></nav>
      <Link to={workspaceRoute} className="detail-login">{authLabel} <ArrowRight size={15} /></Link>
    </div></header>
    <main className="detail-container detail-main">
      <Link to="/" className="detail-back"><ArrowLeft size={15} /> Back to home</Link>
      <section className="provider-hero"><img src={garageImage} alt="AutoPro Care technician working on a vehicle" /><div className="provider-hero-shade" /><div className="provider-hero-content"><span className="provider-badge"><CheckCircle2 size={14} /> VERIFIED PROVIDER</span><p className="detail-eyebrow">YOUR LOCAL CAR CARE EXPERT</p><h1>AutoPro Care</h1><p>Full-service car care from a team that puts your vehicle first.</p><div className="provider-hero-meta"><span><Star size={16} fill="currentColor" /> <b>4.9</b> (128 reviews)</span><span><MapPin size={16} /> Downtown · 1.2 mi away</span></div><Link to="/book-service?serviceId=routine-maintenance" className="detail-primary">Book with AutoPro Care <ArrowRight size={17} /></Link></div></section>
      <section className="provider-overview"><div><p className="detail-eyebrow">ABOUT THE GARAGE</p><h2>Care you can count on</h2><p>AutoPro Care is a friendly neighborhood garage for everyday maintenance and vehicle care. Their experienced team will explain the work your car needs and help you find a convenient time.</p></div><aside className="provider-facts"><div><span className="detail-icon"><Clock3 size={19} /></span><p><b>Opening hours</b><small>Mon–Sat · 8:00 AM–6:00 PM</small></p></div><div><span className="detail-icon"><MapPin size={19} /></span><p><b>Location</b><small>Downtown · 1.2 mi away</small></p></div><div><span className="detail-icon"><ShieldCheck size={19} /></span><p><b>Provider status</b><small>Verified on Car Care</small></p></div></aside></section>
      <section className="detail-section" id="provider-services"><div className="detail-section-heading"><div><p className="detail-eyebrow">EXPERT HELP FOR YOUR CAR</p><h2>Services at AutoPro Care</h2><p>Choose a service to see what is included and book your visit.</p></div></div><div className="detail-service-grid">{services.map((service) => <article className="detail-service-card" key={service.id}><img src={service.image} alt={service.alt} /><div><span className="detail-eyebrow">CAR CARE</span><h3>{service.name}</h3><p>{service.description}</p><div className="detail-service-bottom"><b>From {service.price}</b><Link to={`/service-details/${service.id}`} aria-label={`View ${service.name} details`}><ArrowUpRight size={17} /></Link></div></div></article>)}</div></section>
      <section className="provider-booking-banner"><div><span className="detail-icon"><CalendarDays size={20} /></span><div><h2>Need a hand with your car?</h2><p>Book a service with AutoPro Care and choose your preferred time.</p></div></div><Link to="/book-service?serviceId=routine-maintenance" className="detail-primary">Book now <ArrowRight size={17} /></Link></section>
    </main>
    <footer className="detail-footer" id="footer"><div className="detail-container detail-footer-inner"><Link to="/" className="detail-logo"><span className="detail-logo-mark"><Wrench size={18} /></span>Car Care</Link><p>Find trusted car care, close to home.</p><div><Link to="/">Home</Link><Link to="/service-details">Services</Link><Link to="/login">Log in</Link></div><small>© 2026 Car Care. All rights reserved.</small></div></footer>
  </div>
}
