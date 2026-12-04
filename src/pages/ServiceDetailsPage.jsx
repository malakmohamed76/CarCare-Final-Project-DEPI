import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2, Clock3, MapPin, ShieldCheck, Star, Wrench } from "lucide-react"
import "./ServiceDetailsPage.css"
import { getServiceById } from "../data/services"
import { getDemoUser, getWorkspaceRouteForRole } from "../data/bookingStore"

const providers = [
  { name: "AutoPro Care", location: "Downtown · 1.2 mi away", rating: "4.9", reviews: "128 reviews", image: "https://images.unsplash.com/photo-1646807284302-170c9505b2e7?auto=format&fit=crop&w=700&q=85" },
  { name: "RoadReady Garage", location: "North Park · 3.1 mi away", rating: "4.8", reviews: "74 reviews", image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=700&q=85" },
]

export default function ServiceDetailsPage() {
  const { serviceId } = useParams()
  const service = getServiceById(serviceId)
  const currentUser = getDemoUser()
  const workspaceRoute = currentUser ? getWorkspaceRouteForRole(currentUser.role) : "/login"
  const authLabel = currentUser ? "My workspace" : "Log in"
  return <div className="detail-site">
    <header className="detail-header"><div className="detail-container detail-nav">
      <Link to="/" className="detail-logo"><span className="detail-logo-mark"><Wrench size={18} /></span>Car Care</Link>
      <nav><Link to="/">Home</Link><a href="#available">Services</a><a href="#footer">For providers</a></nav>
      <Link to={workspaceRoute} className="detail-login">{authLabel} <ArrowRight size={15} /></Link>
    </div></header>
    <main className="detail-container detail-main">
      <Link to="/" className="detail-back"><ArrowLeft size={15} /> Back to services</Link>
      <section className="service-hero">
        <div className="service-hero-photo"><img src={service.image} alt={service.alt} /><span><CheckCircle2 size={15} /> Trusted car care</span></div>
        <div className="service-hero-copy"><p className="detail-eyebrow">CAR CARE SERVICES</p><h1>{service.name}</h1><p className="service-lead">{service.description}</p>
          <div className="service-price"><span>Starting from</span><strong>{service.price}</strong><small>/ service</small></div>
          <Link to={`/book-service?serviceId=${service.id}`} className="detail-primary">Book this service <ArrowRight size={17} /></Link>
          <div className="service-trust"><span><ShieldCheck size={16} /> Verified providers</span><span><Star size={16} /> Top rated locally</span></div>
        </div>
      </section>
      <section className="service-information"><div className="detail-section-heading"><div><p className="detail-eyebrow">WHAT TO EXPECT</p><h2>Care that keeps you moving</h2></div></div>
        <div className="service-info-grid"><article className="service-info-card"><span className="detail-icon"><Wrench size={20} /></span><h3>About this service</h3><p>{service.description} Our experienced local providers will check your car, explain the work, and confirm the cost with you before they begin.</p><ul>{service.includes.map((item) => <li key={item}><Check size={15} /> {item}</li>)}</ul></article>
          <article className="service-info-card service-quick-card"><h3>Service details</h3><div><Clock3 size={17} /><span><b>Typical duration</b><small>{service.duration}</small></span></div><div><MapPin size={17} /><span><b>Service area</b><small>Available at local garages</small></span></div><div><CalendarDays size={17} /><span><b>Booking</b><small>Choose a time with your provider</small></span></div></article>
        </div>
      </section>
      <section className="detail-section" id="available"><div className="detail-section-heading"><div><p className="detail-eyebrow">LOCAL EXPERTS, READY TO HELP</p><h2>Available near you</h2><p>Compare trusted garages and choose the right fit.</p></div><Link to="/service-provider-details" className="detail-text-link">See all providers <ArrowRight size={15} /></Link></div>
        <div className="detail-provider-grid">{providers.map((provider) => <article className="detail-provider-card" key={provider.name}><img src={provider.image} alt={`${provider.name} garage`} /><div className="detail-provider-body"><div className="detail-provider-title"><h3>{provider.name}</h3><span><Star size={14} fill="currentColor" /> {provider.rating}</span></div><p>{provider.location}</p><div className="detail-provider-bottom"><small>{provider.reviews}</small><Link to="/service-provider-details">View details <ArrowUpRight size={14} /></Link></div></div></article>)}</div>
      </section>
      <section className="detail-cta"><div><p className="detail-eyebrow">READY WHEN YOU ARE</p><h2>Give your car the care it deserves.</h2><p>Choose a trusted provider and book a time that suits you.</p></div><Link to={`/book-service?serviceId=${service.id}`} className="detail-primary">Book a service <ArrowRight size={17} /></Link></section>
    </main>
    <footer className="detail-footer" id="footer"><div className="detail-container detail-footer-inner"><Link to="/" className="detail-logo"><span className="detail-logo-mark"><Wrench size={18} /></span>Car Care</Link><p>Find trusted car care, close to home.</p><div><Link to="/">Home</Link><Link to="/login">Log in</Link><Link to="/register">Create account</Link></div><small>© 2026 Car Care. All rights reserved.</small></div></footer>
  </div>
}
