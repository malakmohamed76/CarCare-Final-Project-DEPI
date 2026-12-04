import { useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from "lucide-react"
import "./HomePage.css"
import { services } from "../data/services"
import { getDemoUser, getWorkspaceRouteForRole } from "../data/bookingStore"

const garages = [
  {
    name: "AutoPro Care",
    specialty: "Full-service car care",
    location: "Downtown · 1.2 mi away",
    rating: "4.9",
    reviews: "128 reviews",
    image: "https://images.unsplash.com/photo-1646807284302-170c9505b2e7?auto=format&fit=crop&w=900&q=85",
    alt: "Technician inspecting a vehicle at AutoPro Care",
    tag: "Top rated",
  },
  {
    name: "Shine Auto Studio",
    specialty: "Washing & detailing",
    location: "West End · 2.4 mi away",
    rating: "4.8",
    reviews: "96 reviews",
    image: "https://images.unsplash.com/photo-1543857182-68106299b6b2?auto=format&fit=crop&w=900&q=85",
    alt: "A car being professionally cleaned",
    tag: "Popular",
  },
  {
    name: "RoadReady Garage",
    specialty: "Maintenance & wheels",
    location: "North Park · 3.1 mi away",
    rating: "4.8",
    reviews: "74 reviews",
    image: "https://images.unsplash.com/photo-1782235869345-18e03baf7f5b?auto=format&fit=crop&w=900&q=85",
    alt: "Close view of a wheel receiving professional care",
    tag: "Verified",
  },
]

function HomePage() {
  const [serviceQuery, setServiceQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const currentUser = getDemoUser()
  const workspaceRoute = currentUser ? getWorkspaceRouteForRole(currentUser.role) : "/login"
  const authLabel = currentUser ? "My workspace" : "Log in"

  const filteredServices = services.filter((service) => {
    const searchText = `${service.name} ${service.description} ${service.category}`.toLowerCase()
    return searchText.includes(serviceQuery.trim().toLowerCase())
  })

  function handleServiceSearch(event) {
    event.preventDefault()
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false)
  }

  return (
    <main className="homepage" id="home">
      <header className="homepage-header">
        <div className="homepage-header-inner">
          <Link to="/" className="homepage-logo" aria-label="Car Care home" onClick={closeMobileMenu}>
            <span className="homepage-logo-mark"><Wrench size={18} strokeWidth={2.5} /></span>
            <span>Car Care</span>
          </Link>

          <button
            className="homepage-menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`homepage-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            <a href="#home" onClick={closeMobileMenu}>Home</a>
            <a href="#services" onClick={closeMobileMenu}>Services</a>
            <a href="#how-it-works" onClick={closeMobileMenu}>How it works</a>
            <a href="#provider-partners" onClick={closeMobileMenu}>For providers</a>
            <Link className="homepage-mobile-login" to={workspaceRoute} onClick={closeMobileMenu}>{authLabel}</Link>
          </nav>

          <Link to={workspaceRoute} className="homepage-login">{authLabel}</Link>
        </div>
      </header>

      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-hero-eyebrow"><span /> CAR CARE, MADE SIMPLE</p>
            <h1>Great care for your car.<br /><em>Less hassle for you.</em></h1>
            <p className="home-hero-description">Find trusted car care near you, compare your options, and get back to what matters.</p>
            <div className="home-hero-actions">
              <a href="#services" className="home-primary-button">Explore services <ArrowRight size={17} /></a>
              <a href="#how-it-works" className="home-text-link">How it works <ArrowUpRight size={16} /></a>
            </div>
            <div className="home-hero-trust">
              <span className="home-trust-stars"><Star size={14} fill="currentColor" /> 4.9/5</span>
              <span>Trusted by local drivers</span>
            </div>
          </div>

          <div className="home-hero-visual">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=88"
              alt="A polished car ready for a smooth drive"
              fetchPriority="high"
            />
            <div className="home-hero-image-shade" />
            <div className="home-hero-image-note">
              <span className="home-image-note-icon"><ShieldCheck size={19} /></span>
              <span><strong>Care you can trust</strong><small>Quality service, close to home</small></span>
            </div>
            <div className="home-hero-image-dot" />
          </div>
        </div>
      </section>

      <section className="home-search-wrap" aria-label="Find a car service">
        <form className="home-search-card" onSubmit={handleServiceSearch}>
          <label className="home-search-field" htmlFor="service-search">
            <span className="home-search-icon"><Search size={19} /></span>
            <span className="home-search-label"><strong>What does your car need?</strong><input id="service-search" type="search" value={serviceQuery} onChange={(event) => setServiceQuery(event.target.value)} placeholder="Try car wash or maintenance" /></span>
          </label>
          <div className="home-search-divider" />
          <div className="home-search-location">
            <span className="home-search-icon"><MapPin size={19} /></span>
            <span><strong>Your location</strong><small>Choose an area</small></span>
          </div>
          <button className="home-search-button" type="submit">Find a service <ArrowRight size={17} /></button>
        </form>
      </section>

      <section className="home-stats" aria-label="Car Care at a glance">
        <div className="home-stat"><strong>250<span>+</span></strong><small>Ways to care for your car</small></div>
        <div className="home-stat"><strong>4.9<span>/5</span></strong><small>Average driver rating</small></div>
        <div className="home-stat"><strong>50<span>+</span></strong><small>Trusted local garages</small></div>
      </section>

      <section className="home-section home-services" id="services">
        <div className="home-section-heading home-section-heading-row">
          <div>
            <p className="home-section-eyebrow">THE CARE YOUR CAR DESERVES</p>
            <h2>Popular services</h2>
            <p>Find the right care to keep your car running at its best.</p>
          </div>
          <a href="#providers" className="home-section-link">Browse all services <ArrowRight size={16} /></a>
        </div>

        {filteredServices.length > 0 ? (
          <div className="home-service-list">
            {filteredServices.map((service) => (
              <article className="home-service-card" key={service.name}>
                <div className="home-service-image-wrap">
                  <img src={service.image} alt={service.alt} loading="lazy" />
                  <span className="home-service-image-arrow"><ArrowUpRight size={17} /></span>
                </div>
                <div className="home-service-copy">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <Link to={`/service-details/${service.id}`} className="home-card-link">View details <ArrowRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="home-empty-search">No matching service found. Try “wash” or “maintenance”.</p>
        )}
      </section>

      <section className="home-section home-providers" id="providers">
        <div className="home-section-heading home-section-heading-row">
          <div>
            <p className="home-section-eyebrow">LOCAL EXPERTS, READY TO HELP</p>
            <h2>Meet your next go-to garage</h2>
            <p>Browse trusted providers and choose the right fit for your car.</p>
          </div>
          <a href="#providers" className="home-section-link">View all providers <ArrowRight size={16} /></a>
        </div>

        <div className="home-provider-list">
          {garages.map((garage) => (
            <article className="home-provider-card" key={garage.name}>
              <div className="home-provider-image-wrap">
                <img src={garage.image} alt={garage.alt} loading="lazy" />
                <span className="home-provider-tag"><CheckCircle2 size={13} /> {garage.tag}</span>
              </div>
              <div className="home-provider-copy">
                <div className="home-provider-title-row">
                  <h3>{garage.name}</h3>
                  <span className="home-rating"><Star size={14} fill="currentColor" /> {garage.rating}</span>
                </div>
                <p className="home-provider-specialty">{garage.specialty}</p>
                <p className="home-provider-location"><MapPin size={14} /> {garage.location}</p>
                <div className="home-provider-bottom">
                  <span>{garage.reviews}</span>
                  <Link to="/service-provider-details" aria-label={`View ${garage.name} details`}>View details <ArrowRight size={14} /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-how" id="how-it-works">
        <div className="home-how-inner">
          <div className="home-how-intro">
            <p className="home-section-eyebrow">A BETTER WAY TO CAR CARE</p>
            <h2>Getting great care is easier than ever.</h2>
            <p>Skip the guesswork. Find a service, choose a provider, and book when it works for you.</p>
            <a href="#services" className="home-section-link">Find your service <ArrowRight size={16} /></a>
          </div>
          <div className="home-how-steps">
            <article className="home-how-step">
              <span className="home-step-icon"><Search size={20} /></span>
              <div><span className="home-step-number">01</span><h3>Find what you need</h3><p>Explore services that fit your car and your day.</p></div>
            </article>
            <article className="home-how-step">
              <span className="home-step-icon"><ShieldCheck size={20} /></span>
              <div><span className="home-step-number">02</span><h3>Choose with confidence</h3><p>Compare trusted local providers and reviews.</p></div>
            </article>
            <article className="home-how-step">
              <span className="home-step-icon"><CalendarDays size={20} /></span>
              <div><span className="home-step-number">03</span><h3>Book at your convenience</h3><p>Pick a time that works and let the experts help.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="home-cta" id="ready-to-book">
        <div className="home-cta-inner">
          <div className="home-cta-mark"><Clock3 size={24} /></div>
          <div className="home-cta-copy">
            <p>ONE LESS THING ON YOUR TO-DO LIST</p>
            <h2>Give your car the care it deserves.</h2>
            <span>Find a trusted service and book with less hassle.</span>
          </div>
          <a href="#services" className="home-cta-button">Explore services <ArrowRight size={17} /></a>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-footer-main">
          <div className="home-footer-brand">
            <Link to="/" className="homepage-logo">
              <span className="homepage-logo-mark"><Wrench size={18} strokeWidth={2.5} /></span>
              <span>Car Care</span>
            </Link>
            <p>Good care for your car, made easier.</p>
          </div>
          <div className="home-footer-column" id="provider-partners">
            <h3>Explore</h3>
            <a href="#services">Services</a>
            <a href="#providers">Local garages</a>
            <a href="#how-it-works">How it works</a>
          </div>
          <div className="home-footer-column">
            <h3>Your account</h3>
            <Link to="/login">Log in</Link>
            <Link to="/register">Create account</Link>
          </div>
          <div className="home-footer-column">
            <h3>For providers</h3>
            <a href="#provider-partners">Partner with us</a>
            <a href="#provider-partners">Learn more</a>
          </div>
        </div>
        <div className="home-footer-bottom">
          <span>© 2026 Car Care. All rights reserved.</span>
          <span>Made for smoother journeys.</span>
        </div>
      </footer>
    </main>
  )
}

export default HomePage
