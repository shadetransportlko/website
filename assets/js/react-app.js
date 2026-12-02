// Shade Transport Private Limited - Master React 18 Application
// Featuring Sticky Header, Animated Hero, Unified Fleet Carousel, 24/7 Assistance & Directors
const { useState, useMemo, useEffect } = React;

const FLEET_DATA = window.FLEET_DATA || [];
const NETWORK_NODES = window.NETWORK_NODES || [];
const DIRECTORS_DATA = window.DIRECTORS_DATA || [];
const FLEET_STANDARDS = window.FLEET_STANDARDS || [];

// Clean single-color SVG icon library (Lucide-style) — replaces all system emojis
function SvgIcon({ name, size = 18, color = 'currentColor', filled = false }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: filled ? color : 'none',
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    style: { flexShrink: 0 },
  };
  switch (name) {
    case 'phone':
      return <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
    case 'whatsapp':
      return <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" style={{ flexShrink: 0 }}><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>;
    case 'truck':
      return <svg {...props}><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>;
    case 'shield':
      return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
    case 'satellite':
      return <svg {...props}><path d="M13 7 9 3 5 7l4 4"/><path d="m17 11 4 4-4 4-4-4"/><path d="m8 12 4 4 6-6-4-4Z"/><path d="m16 8 3-3"/><path d="M9 21a6 6 0 0 0-6-6"/></svg>;
    case 'zap':
      return <svg {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
    case 'leaf':
      return <svg {...props}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>;
    case 'globe':
      return <svg {...props}><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>;
    case 'clock':
      return <svg {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
    case 'wrench':
      return <svg {...props}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
    case 'siren':
      return <svg {...props}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
    case 'mapPin':
      return <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
    case 'building':
      return <svg {...props}><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>;
    case 'layers':
      return <svg {...props}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>;
    case 'flask':
      return <svg {...props}><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>;
    case 'settings':
      return <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
    case 'package':
      return <svg {...props}><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
    case 'car':
      return <svg {...props}><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>;
    case 'train':
      return <svg {...props}><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/></svg>;
    case 'highway':
      return <svg {...props}><path d="M4 19 8 5"/><path d="M16 5l4 14"/><path d="M12 8v2"/><path d="M12 14v2"/></svg>;
    case 'star':
      return <svg {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
    case 'chevronDown':
      return <svg {...props}><polyline points="6 9 12 15 18 9"/></svg>;
    case 'close':
      return <svg {...props}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
    case 'arrowLeft':
      return <svg {...props}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>;
    case 'arrowRight':
      return <svg {...props}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
    default:
      return <svg {...props}><circle cx="12" cy="12" r="9"/></svg>;
  }
}

function ShadeTransportApp() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFleetFilter, setActiveFleetFilter] = useState("all");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [activeFaq, setActiveFaq] = useState(0);
  const [callToggleMode, setCallToggleMode] = useState("call"); // 'call' | 'whatsapp'
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);

  // Sticky Header Scroll Shadow
  useEffect(() => {
    const onScroll = () => setIsHeaderScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lightweight IntersectionObserver Scroll-Reveal Animations
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-on-scroll');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    nodes.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // India Map State
  const [activeMapFilter, setActiveMapFilter] = useState("all");
  const [selectedNode, setSelectedNode] = useState(
    NETWORK_NODES.find(n => n.id === "delhi") || NETWORK_NODES[1]
  );

  // Filtered Fleet
  const filteredFleet = useMemo(() => {
    if (activeFleetFilter === "all") return FLEET_DATA;
    return FLEET_DATA.filter(item => item.category === activeFleetFilter);
  }, [activeFleetFilter]);

  // Filtered Map Nodes
  const filteredMapNodes = useMemo(() => {
    if (activeMapFilter === "all") return NETWORK_NODES;
    if (activeMapFilter === "ports") return NETWORK_NODES.filter(n => n.type === "port" || n.type === "hub");
    if (activeMapFilter === "metros") return NETWORK_NODES.filter(n => ["mumbai", "delhi", "kolkata", "bengaluru", "chennai", "hyderabad", "ahmedabad", "lucknow"].includes(n.id));
    if (activeMapFilter === "regional") return NETWORK_NODES.filter(n => ["kanpur", "agra", "varanasi", "gorakhpur", "patna", "jaipur", "chandigarh", "lucknow"].includes(n.id));
    return NETWORK_NODES;
  }, [activeMapFilter]);

  const lucknowHub = NETWORK_NODES.find(n => n.id === "lucknow") || { x: 435, y: 250 };

  return (
    <div className="site-wrapper">
      {/* Sticky Top Header */}
      <header className={`hero-top-header ${isHeaderScrolled ? 'is-scrolled' : ''}`}>
        <div className="hero-top-header-inner">
          <a href="#top" className="header-brand-lockup" aria-label="Shade Transport Private Limited Home">
            <img src="assets/images/shade-logo-mark.png" alt="Shade Transport Logo" className="brand-logo-mark" width="40" height="36" />
            <div className="brand-text">
              <span className="brand-name">shade<span>transport</span></span>
              <span className="brand-tagline">Private Limited · Lucknow</span>
            </div>
          </a>

          <nav className="hero-top-nav" aria-label="Main Navigation">
            <a href="#top" className="hero-top-link">Home</a>
            <a href="#services" className="hero-top-link">Services</a>
            <a href="#journey" className="hero-top-link">Track</a>
            <a href="#contact" className="hero-top-link">Contact</a>
          </nav>

          <a href="tel:+919956750380" className="header-hotline-btn">
            <SvgIcon name="phone" size={14} color="#FFFFFF" />
            Call 24/7 Hotline
          </a>
        </div>
      </header>

      {/* Redesigned Hero Section — Warm Cream (#F5F2EB) */}
      <section className="hero-v2" id="top">
        <div className="hero-v2-container">
          {/* Left Column — Animated Text Reveal & Action Buttons */}
          <div className="hero-v2-left">
            <h1 className="hero-v2-lucknow hero-anim-item hero-anim-delay-1">Lucknow.</h1>
            <h2 className="hero-v2-company hero-anim-item hero-anim-delay-2">
              Shade Transport<br />Private Limited
            </h2>
            <p className="hero-v2-desc hero-anim-item hero-anim-delay-3">
              Looking for goods transportation or movers and packers in Lucknow? Shade Transport Private Limited provides round-the-clock 24/7 full truckloads (FTL), part loads (PTL), container shipping, and household relocation across India&apos;s highways, cities, and ports.
            </p>
            <div className="hero-v2-actions hero-anim-item hero-anim-delay-4">
              <a href="#journey" className="hero-v2-btn hero-v2-btn--dark">
                Explore India Map &amp; Ports <span aria-hidden="true">→</span>
              </a>
              <a
                href="https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20need%2024%2F7%20transport%20assistance%20or%20packers%20and%20movers%20service.%20Please%20share%20details."
                className="hero-v2-btn hero-v2-btn--whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                Chat on WhatsApp (24/7)
              </a>
            </div>
          </div>

          {/* Right Column — Deep Charcoal Quick Dispatch Connect Card */}
          <div className="hero-dispatch-card">
            <span className="dispatch-eyebrow">
              <span className="dispatch-eyebrow-rule"></span>
              QUICK DISPATCH CONNECT
            </span>
            <h3 className="dispatch-title">
              Quick Dispatch Connect - 24/7 Assistance Channel
            </h3>

            <div className="dispatch-toggle-bar" role="tablist" aria-label="24/7 Assistance Channel">
              <button
                type="button"
                role="tab"
                aria-selected={callToggleMode === 'call'}
                className={`dispatch-toggle-pill ${callToggleMode === 'call' ? 'is-active-call' : ''}`}
                onClick={() => setCallToggleMode('call')}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Phone Hotline
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={callToggleMode === 'whatsapp'}
                className={`dispatch-toggle-pill ${callToggleMode === 'whatsapp' ? 'is-active-wa' : ''}`}
                onClick={() => setCallToggleMode('whatsapp')}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                WhatsApp Desk
              </button>
            </div>

            <div className="dispatch-inner-panel">
              <span className="dispatch-phone-display">+91 9956750380</span>
              <span className="dispatch-live-row">
                <span className="dispatch-live-dot"></span>
                {callToggleMode === 'call'
                  ? 'Live Dispatch Officer On Duty · Zero Wait Time'
                  : 'WhatsApp Dispatch Desk Online Now · Instant Quote'}
              </span>
              <div>
                {callToggleMode === 'call' ? (
                  <a href="tel:+919956750380" className="dispatch-action-btn dispatch-action-btn--call">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    Call 24/7 Hotline
                  </a>
                ) : (
                  <a
                    href="https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20need%20immediate%20transport%20assistance%20or%20truck%20quote."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dispatch-action-btn dispatch-action-btn--wa"
                  >
                    <SvgIcon name="whatsapp" size={16} color="#FFFFFF" />
                    Chat on WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Angled Asphalt Highway Road + Animated "SHADE TRANSPORT" Container Truck */}
        <div className="hero-highway-stage" aria-hidden="true">
          <div className="hero-road-band">
            <div className="hero-road-dashes"></div>

            {/* Clean wrapper ID #hero-custom-truck-wrap for easy asset swap */}
            <div id="hero-custom-truck-wrap" className="hero-truck-wrap">
              <div className="hero-truck-cruise">
                <svg
                  className="hero-truck-svg"
                  viewBox="0 0 540 230"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Shade Transport Container Truck"
                >
                  {/* Asphalt contact shadow */}
                  <ellipse cx="272" cy="196" rx="228" ry="18" fill="rgba(10, 14, 15, 0.55)" />

                  {/* === CONTAINER TRAILER (Back-Left to Center) === */}
                  {/* Top roof plane */}
                  <polygon points="36,52 96,24 342,58 290,90" fill="#323D3F" stroke="#B85231" strokeWidth="2.5" strokeLinejoin="round" />
                  {/* Roof corrugation ribs */}
                  <g stroke="#222A2B" strokeWidth="1.5" opacity="0.75">
                    <line x1="60" y1="41" x2="115" y2="66" />
                    <line x1="88" y1="36" x2="143" y2="62" />
                    <line x1="118" y1="32" x2="173" y2="59" />
                    <line x1="148" y1="36" x2="203" y2="63" />
                    <line x1="178" y1="40" x2="233" y2="67" />
                    <line x1="208" y1="44" x2="263" y2="71" />
                    <line x1="238" y1="48" x2="293" y2="75" />
                    <line x1="268" y1="52" x2="320" y2="79" />
                  </g>

                  {/* Left-facing main side panel of container */}
                  <polygon points="36,52 290,90 290,164 36,124" fill="#1E282A" stroke="#B85231" strokeWidth="3" strokeLinejoin="round" />
                  {/* Container vertical ribbing */}
                  <g stroke="#141B1C" strokeWidth="2" opacity="0.7">
                    <line x1="58" y1="56" x2="58" y2="127" />
                    <line x1="78" y1="59" x2="78" y2="130" />
                    <line x1="98" y1="62" x2="98" y2="133" />
                    <line x1="118" y1="65" x2="118" y2="136" />
                    <line x1="138" y1="68" x2="138" y2="140" />
                    <line x1="158" y1="71" x2="158" y2="143" />
                    <line x1="178" y1="74" x2="178" y2="146" />
                    <line x1="198" y1="77" x2="198" y2="149" />
                    <line x1="218" y1="80" x2="218" y2="152" />
                    <line x1="238" y1="83" x2="238" y2="156" />
                    <line x1="258" y1="86" x2="258" y2="159" />
                    <line x1="274" y1="88" x2="274" y2="161" />
                  </g>

                  {/* Front container bulkhead */}
                  <polygon points="290,90 342,58 342,134 290,164" fill="#182022" stroke="#B85231" strokeWidth="2.5" strokeLinejoin="round" />

                  {/* SHADE TRANSPORT Brand Lettering aligned to container perspective */}
                  <g transform="matrix(0.985, 0.148, 0, 1, 0, 0)">
                    <text
                      x="164"
                      y="76"
                      textAnchor="middle"
                      fill="#D2A45E"
                      fontFamily="Newsreader, Georgia, serif"
                      fontWeight="700"
                      fontSize="30"
                      letterSpacing="5"
                    >
                      SHADE
                    </text>
                    <text
                      x="164"
                      y="98"
                      textAnchor="middle"
                      fill="#DF8556"
                      fontFamily="Manrope, sans-serif"
                      fontWeight="700"
                      fontSize="13.5"
                      letterSpacing="4.5"
                    >
                      TRANSPORT
                    </text>
                  </g>

                  {/* Trailer Chassis Underframe */}
                  <polygon points="44,125 292,164 292,175 44,135" fill="#141A1B" />
                  <rect x="130" y="138" width="48" height="9" transform="rotate(8.8 130 138)" fill="#2F3A3C" />

                  {/* === HEAVY COMMERCIAL CAB (Front-Right) === */}
                  {/* Tractor chassis & fifth-wheel frame */}
                  <polygon points="292,148 416,120 456,158 336,184" fill="#182022" />
                  {/* Fuel tank */}
                  <rect x="292" y="148" width="42" height="20" rx="6" transform="rotate(8.5 292 148)" fill="#9AA3A5" stroke="#4D5759" strokeWidth="1.5" />
                  <line x1="305" y1="150" x2="302" y2="170" stroke="#2D3638" strokeWidth="2" />
                  <line x1="322" y1="152" x2="319" y2="173" stroke="#2D3638" strokeWidth="2" />

                  {/* Cab upper sleeper & roof fairing */}
                  <path d="M332 62 L390 48 L434 62 L448 92 L378 106 L332 88 Z" fill="#495456" stroke="#252E30" strokeWidth="1.5" />
                  {/* Cab left side panel */}
                  <polygon points="332,68 386,78 386,162 332,148" fill="#3C4648" stroke="#20282A" strokeWidth="1.5" />
                  {/* Rust orange cab lower accent stripe */}
                  <polygon points="332,126 386,138 386,162 332,148" fill="#B85231" />
                  {/* Cab side window */}
                  <polygon points="342,78 378,86 378,112 342,102" fill="#121819" stroke="#242E30" strokeWidth="1.5" />

                  {/* Cab front face */}
                  <polygon points="386,78 448,66 466,108 466,158 386,168" fill="#414B4D" stroke="#222B2D" strokeWidth="1.5" />
                  {/* Panoramic Front Windshield */}
                  <polygon points="392,82 446,71 458,104 396,115" fill="#151D1F" stroke="#273133" strokeWidth="1.5" />
                  <polygon points="402,85 418,81 408,108 398,110" fill="rgba(255,255,255,0.12)" />

                  {/* Front Grille */}
                  <polygon points="398,122 456,112 458,140 398,148" fill="#1D2527" stroke="#2E383A" strokeWidth="1.2" />
                  <line x1="402" y1="128" x2="454" y2="120" stroke="#647072" strokeWidth="1.8" />
                  <line x1="402" y1="135" x2="455" y2="127" stroke="#647072" strokeWidth="1.8" />
                  <line x1="402" y1="142" x2="456" y2="134" stroke="#647072" strokeWidth="1.8" />

                  {/* Rust-Orange Front Bumper + Glowing Headlights */}
                  <polygon points="386,149 468,137 468,158 386,170" fill="#B85231" stroke="#8C391F" strokeWidth="1.5" />
                  <polygon points="394,151 412,148 412,158 394,161" fill="#FDE68A" />
                  <polygon points="444,143 462,140 462,150 444,153" fill="#FDE68A" />

                  {/* Side mirror */}
                  <rect x="378" y="84" width="6" height="22" rx="2" fill="#1C2526" />

                  {/* === 5 ANIMATED WHEELS (3 Trailer + 2 Cab) === */}
                  {[
                    { cx: 74, cy: 138, r: 15 },
                    { cx: 108, cy: 144, r: 15 },
                    { cx: 142, cy: 150, r: 15 },
                    { cx: 280, cy: 168, r: 16 },
                    { cx: 368, cy: 176, r: 17 },
                  ].map((w, idx) => (
                    <g key={idx}>
                      <circle cx={w.cx} cy={w.cy} r={w.r} fill="#141A1B" stroke="#0B0F10" strokeWidth="2" />
                      <circle cx={w.cx} cy={w.cy} r={w.r * 0.56} fill="#9CA5A7" />
                      <g className="truck-wheel-spokes">
                        <line x1={w.cx - w.r * 0.45} y1={w.cy} x2={w.cx + w.r * 0.45} y2={w.cy} stroke="#2B3537" strokeWidth="2" />
                        <line x1={w.cx} y1={w.cy - w.r * 0.45} x2={w.cx} y2={w.cy + w.r * 0.45} stroke="#2B3537" strokeWidth="2" />
                      </g>
                      <circle cx={w.cx} cy={w.cy} r={w.r * 0.22} fill="#2B3537" />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner Strip */}
      <section className="stats-strip">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Service &amp; Highway Assistance</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">28+</span>
            <span className="stat-label">States &amp; UTs Connected</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">12</span>
            <span className="stat-label">Vehicle Categories</span>
          </div>
          <div className="stat-item">
            <span className="stat-number" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              4.5
              <SvgIcon name="star" size={24} color="#D95D39" filled={true} />
            </span>
            <span className="stat-label">60+ Google Reviews</span>
          </div>
        </div>
      </section>

      {/* ---- TRUSTED CUSTOMERS / CLIENTS SECTION (TOP OF SERVICES WE OFFER) ---- */}
      <section className="clients-section reveal-on-scroll" id="clients">
        <div className="container-boxed">
          <div className="section-heading" style={{ justifyContent: 'center', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div className="eyebrow"><span className="eyebrow-line"></span> OUR TRUSTED CLIENTS &amp; PARTNERS</div>
            <h2>Trusted by India&apos;s<br /><em>Leading Businesses.</em></h2>
            <p className="heading-aside" style={{ textAlign: 'center', marginTop: '8px' }}>
              From government corporations to global e-commerce giants — Shade Transport is the preferred logistics partner for businesses across India.
            </p>
          </div>

          {/* Infinite auto-scroll marquee */}
          <div className="clients-marquee-wrap">
            <div className="clients-marquee">
              {[
                { name: 'Central Warehousing Corporation', short: 'CWC', icon: 'building', color: '#1E293B', bg: '#FFFFFF' },
                { name: 'Duroply Industries',              short: 'DUROPLY', icon: 'layers', color: '#C2410C', bg: '#FFFFFF' },
                { name: 'Fairmate Chemicals',              short: 'FAIRMATE', icon: 'flask', color: '#1E293B', bg: '#FFFFFF' },
                { name: 'Saldar',                          short: 'SALDAR', icon: 'settings', color: '#C2410C', bg: '#FFFFFF' },
                { name: 'Hemko',                           short: 'HEMKO', icon: 'wrench', color: '#1E293B', bg: '#FFFFFF' },
                { name: 'Ticom Heels',                     short: 'TICOM', icon: 'shield', color: '#C2410C', bg: '#FFFFFF' },
                { name: 'D.R Auto',                        short: 'D.R AUTO', icon: 'car', color: '#1E293B', bg: '#FFFFFF' },
                { name: 'Amazon India',                    short: 'AMAZON', icon: 'package', color: '#C2410C', bg: '#FFFFFF' },
                { name: 'Indian Railways',                 short: 'RAILWAYS', icon: 'train', color: '#1E293B', bg: '#FFFFFF' },
                // Duplicate for seamless loop
                { name: 'Central Warehousing Corporation', short: 'CWC', icon: 'building', color: '#1E293B', bg: '#FFFFFF' },
                { name: 'Duroply Industries',              short: 'DUROPLY', icon: 'layers', color: '#C2410C', bg: '#FFFFFF' },
                { name: 'Fairmate Chemicals',              short: 'FAIRMATE', icon: 'flask', color: '#1E293B', bg: '#FFFFFF' },
                { name: 'Saldar',                          short: 'SALDAR', icon: 'settings', color: '#C2410C', bg: '#FFFFFF' },
                { name: 'Hemko',                           short: 'HEMKO', icon: 'wrench', color: '#1E293B', bg: '#FFFFFF' },
                { name: 'Ticom Heels',                     short: 'TICOM', icon: 'shield', color: '#C2410C', bg: '#FFFFFF' },
                { name: 'D.R Auto',                        short: 'D.R AUTO', icon: 'car', color: '#1E293B', bg: '#FFFFFF' },
                { name: 'Amazon India',                    short: 'AMAZON', icon: 'package', color: '#C2410C', bg: '#FFFFFF' },
                { name: 'Indian Railways',                 short: 'RAILWAYS', icon: 'train', color: '#1E293B', bg: '#FFFFFF' },
              ].map((c, i) => (
                <div key={i} className="client-logo-card" style={{ background: c.bg, borderColor: '#D6D1C4' }}>
                  <div className="client-logo-icon" style={{ background: '#EAE5D9', color: c.color }}>
                    <SvgIcon name={c.icon} size={22} color={c.color} />
                  </div>
                  <div className="client-logo-info">
                    <span className="client-logo-short" style={{ color: c.color }}>{c.short}</span>
                    <span className="client-logo-full">{c.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div className="clients-stats-row">
            <div className="clients-stat"><strong>52+</strong><span>Trusted Partners</span></div>
            <div className="clients-stat"><strong>4788+</strong><span>Shipments Delivered</span></div>
            <div className="clients-stat"><strong>100%</strong><span>On-Time Delivery Rate</span></div>
          </div>
        </div>
      </section>

      {/* Services Automatic Slider: 6 Offers */}
      <section className="section-pad reveal-on-scroll" id="services">
        <div className="container-boxed">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line"></span> SERVICES WE OFFER · 6 CORE OFFERS</div>
              <h2>All Types of Transport.<br /><em>Pan-India Network.</em></h2>
            </div>
            <p className="heading-aside">
              From full truckloads to certified packers and movers, Shade Transport Private Limited provides round-the-clock end-to-end transportation services across India.
            </p>
          </div>

          {(() => {
            const SERVICE_OFFERS = [
              {
                index: '01 / FTL FREIGHT',
                title: 'Full Truckload (FTL)',
                desc: 'Dedicated non-stop trucks assigned exclusively to your consignment from Lucknow to any destination or port across India. Direct point-to-point transit with zero intermediate handling.',
                tags: ['Direct Highway Transit', 'Sealed Containers', '24/7 Monitored'],
                cta: 'Book FTL via WhatsApp →',
                href: 'https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20want%20to%20inquire%20about%20Full%20Truckload%20(FTL)%20service.',
                external: true,
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
              },
              {
                index: '02 / MOVERS & PACKERS',
                title: 'Packers & Movers',
                desc: 'Professional residential and corporate relocation in Lucknow and interstate. Complete 5-layer protective packing, cautious handling of delicate glassware, furniture assembly, and doorstep unpacking.',
                tags: ['5-Layer Bubble Packing', 'Trained Crew', 'Transit Insurance'],
                cta: 'Plan Home Move →',
                href: 'https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20want%20to%20plan%20a%20home%20or%20office%20move%20with%20your%20movers%20and%20packers%20team.',
                external: true,
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
              },
              {
                index: '03 / PART TRUCKLOAD',
                title: 'Part Truckload (PTL / Parcel)',
                desc: 'Economical shared cargo transportation for smaller commercial shipments that do not require an entire vehicle. Scheduled regional departures connecting Lucknow to major economic hubs.',
                tags: ['Cost Efficient', 'Scheduled Departures', 'Hub Consolidation'],
                cta: 'Inquire Part Load →',
                href: 'https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20have%20a%20part-load%20parcel%20consignment.',
                external: true,
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>,
              },
              {
                index: '04 / INDUSTRIAL & SEAPORTS',
                title: 'Industrial & Port Logistics',
                desc: 'Direct highway and container hauling connecting manufacturing facilities in UP to India’s primary seaports (JNPT, Mundra, Kandla, Chennai, Vizag, Haldia) and inland dry ports (ICDs).',
                tags: ['Port Container Haulage', 'Heavy Plant Machinery', 'ODC Cargo'],
                cta: 'View Port Network →',
                href: '#journey',
                external: false,
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
              },
              {
                index: '05 / REEFER COLD CHAIN',
                title: 'Temperature-Controlled Reefer',
                desc: 'Precision refrigerated trucks maintaining temperatures from -25°C to +15°C for pharmaceuticals, vaccines, dairy products, and perishable agricultural commodities.',
                tags: ['Continuous Temp Log', 'Pharma Grade', 'Express Transit'],
                cta: 'Request Cold Chain →',
                href: 'https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20need%20refrigerated%20reefer%20vehicle%20service.',
                external: true,
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><path d="m4.93 4.93 14.14 14.14"/><path d="m19.07 4.93-14.14 14.14"/></svg>,
              },
              {
                index: '06 / WAREHOUSING',
                title: 'Warehousing & Distribution',
                desc: 'Strategically located storage, transshipment, and distribution facilities in Transport Nagar, Lucknow with 24/7 security, material handling equipment, and inventory control.',
                tags: ['Transport Nagar Lucknow', 'Safe Staging', '24/7 Security'],
                cta: 'Inquire Warehousing →',
                href: 'https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20am%20interested%20in%20warehousing%20and%20staging%20at%20Transport%20Nagar%20Lucknow.',
                external: true,
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><line x1="9" y1="9" x2="9" y2="9.01"/><line x1="9" y1="12" x2="9" y2="12.01"/><line x1="9" y1="15" x2="9" y2="15.01"/><line x1="9" y1="18" x2="9" y2="18.01"/></svg>,
              },
            ];

            const [serviceSlide, setServiceSlide] = React.useState(0);
            const [isPaused, setIsPaused] = React.useState(false);
            const totalOffers = SERVICE_OFFERS.length;

            React.useEffect(() => {
              if (isPaused) return;
              const timer = setInterval(() => {
                setServiceSlide(prev => (prev + 1) % totalOffers);
              }, 3500);
              return () => clearInterval(timer);
            }, [isPaused, totalOffers]);

            const visibleOffers = [0, 1, 2].map(offset => SERVICE_OFFERS[(serviceSlide + offset) % totalOffers]);

            return (
              <div
                className="services-slider-wrap"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div className="services-slider-meta">
                  <span className="services-slider-badge">
                    <span className="pulse-dot" style={{ width: '7px', height: '7px' }}></span>
                    AUTO-SLIDING · 6 SERVICE OFFERS
                  </span>
                  <span className="services-slider-counter">
                    Offer 0{serviceSlide + 1} / 0{totalOffers}
                  </span>
                </div>

                <div className="services-slider-grid" key={serviceSlide}>
                  {visibleOffers.map((srv, idx) => (
                    <article className="service-card services-slide-card" key={`${serviceSlide}-${srv.index}`}>
                      <div className="service-header-row">
                        <span className="service-index">{srv.index}</span>
                        <div className="service-icon-box">{srv.icon}</div>
                      </div>
                      <h3 className="service-title">{srv.title}</h3>
                      <p className="service-desc">{srv.desc}</p>
                      <div className="service-tags">
                        {srv.tags.map((tag, tIdx) => (
                          <span className="service-tag" key={tIdx}>{tag}</span>
                        ))}
                      </div>
                      <a
                        href={srv.href}
                        target={srv.external ? '_blank' : undefined}
                        rel={srv.external ? 'noopener noreferrer' : undefined}
                        className="service-link"
                      >
                        {srv.cta}
                      </a>
                    </article>
                  ))}
                </div>

                <div className="services-slider-controls">
                  <button
                    type="button"
                    className="services-nav-btn"
                    onClick={() => setServiceSlide(s => (s - 1 + totalOffers) % totalOffers)}
                    aria-label="Previous service offer"
                  >
                    <SvgIcon name="arrowLeft" size={15} color="#FFFFFF" />
                    Prev
                  </button>
                  <div className="services-slider-dots" role="tablist" aria-label="Service offers slider">
                    {SERVICE_OFFERS.map((srv, i) => (
                      <button
                        type="button"
                        key={srv.index}
                        className={`services-slider-dot${i === serviceSlide ? ' active' : ''}`}
                        onClick={() => setServiceSlide(i)}
                        aria-label={`Show ${srv.title}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="services-nav-btn"
                    onClick={() => setServiceSlide(s => (s + 1) % totalOffers)}
                    aria-label="Next service offer"
                  >
                    Next
                    <SvgIcon name="arrowRight" size={15} color="#FFFFFF" />
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Merged Fleet Showcase — Interactive Truck Carousel + Standards Trust Badges */}
      <section className="fleet-section section-pad reveal-on-scroll" id="fleet">
        <div className="container-boxed">

          {/* Heading */}
          <div className="fleet-heading-wrapper">
            <div>
              <div className="eyebrow"><span className="eyebrow-line"></span> OUR FLEET · 12 COMMERCIAL VEHICLE CLASSES</div>
              <h2>Engineered for every load.<br /><em>Explore Our Fleet.</em></h2>
            </div>
            <p style={{ maxWidth: '420px', color: 'var(--ink-light)', fontSize: '0.95rem' }}>
              From compact pickups for inner-city distribution to heavy 40ft trailers, 32ft containers, and temperature-controlled reefers — BS-VI certified, AIS-140 GPS tracked.
            </p>
          </div>

          {/* Interactive Truck Photo Carousel — Directly Beneath Headline (Controls Below) */}
          {(() => {
            const FLEET_SLIDES = [
              { src: 'assets/images/tata-signa.jpg',              tag: 'MULTI-AXLE HEAVY · 12 TO 16 WHEELER', icon: 'layers',  title: '1. Heavy Multi-Axle Haulers',             sub: 'Tata Signa 4223.S / 4825 · Ashok Leyland 4220 / 4940 · 25–35 Tonnes · 24–32 Feet' },
              { src: 'assets/images/indian-closed-container.jpg', tag: 'ISO CLOSED BODY · 32FT SXL & MXL',     icon: 'package', title: '2. Closed Body Containers (SXL / MXL)',   sub: 'Tata LPT 1918 / 2821 · Ashok Leyland Ecomet · 7–18 Tonnes · 32ft x 8ft x 8ft' },
              { src: 'assets/images/tata-prima-trailer.jpg',      tag: 'PORT & ODC · 18–22 WHEELER',           icon: 'truck',   title: '3. 40ft Trailers & Low-Bed Carriers',     sub: 'Tata Prima 5530.S · Ashok Leyland 5525 · 28–42+ Tonnes · 40ft Flat / Low-Bed' },
              { src: 'assets/images/eicher-lcv.jpg',              tag: 'REGIONAL LCV / ICV · 6 TYRE',          icon: 'highway', title: '4. Light & Intermediate Commercial',      sub: 'Eicher Pro 2049 / 2095 · Tata 407 · 2.5–10 Tonnes · 10ft–22ft Open / Closed' },
              { src: 'assets/images/tata-ace.jpg',                tag: 'LAST-MILE PICKUP · 4 TYRE',            icon: 'car',     title: 'Mini Pickup & Intra-City (Tata Ace)',     sub: 'Tata Ace / Intra · Bolero Pickup · 0.75–1.5 Tonnes · 7–8.5ft City Delivery' },
              { src: 'assets/images/indian-reefer-truck.jpg',     tag: 'COLD CHAIN REEFER · -25°C TO +25°C',   icon: 'shield',  title: 'Refrigerated Reefer Trucks',              sub: 'Ashok Leyland / Eicher Insulated · 3.0–15 Tonnes · Pharma, Dairy & Frozen' },
            ];
            const [slide, setSlide] = React.useState(0);
            const [fleetPaused, setFleetPaused] = React.useState(false);
            const totalSlides = FLEET_SLIDES.length;

            React.useEffect(() => {
              if (fleetPaused) return;
              const timer = setInterval(() => setSlide(s => (s + 1) % totalSlides), 4000);
              return () => clearInterval(timer);
            }, [fleetPaused, totalSlides]);

            const prev = () => setSlide(s => (s - 1 + totalSlides) % totalSlides);
            const next = () => setSlide(s => (s + 1) % totalSlides);
            const current = FLEET_SLIDES[slide];

            const PDF_FLEET_CATEGORIES = [
              {
                num: '1. Heavy Multi-Axle Haulers',
                models: 'Tata Signa 4223.S / 4825 • Ashok Leyland 4220 / 4940 • BharatBenz',
                photo: 'assets/images/tata-signa.jpg',
                photoTag: 'MULTI-AXLE HEAVY • 12 TO 16 WHEELER',
                photoTitle: 'Multi-Axle Rigid Trucks',
                axle: '4 to 5 Axles',
                payload: '25 – 35 Tonnes',
                dims: '24 – 32 Feet',
                specialty: 'Engineered for high-density industrial freight, steel coils, cement, heavy machinery, and long-haul interstate highway corridors with superior axle load stability.',
                tags: ['44–49T GVW', 'NATIONAL PERMIT', 'HEAVY INDUSTRIAL'],
                modalId: 4,
              },
              {
                num: '2. Closed Body Containers (SXL / MXL)',
                models: 'Tata LPT 1918 / 2821 • Ashok Leyland Ecomet / AVTR 2820 • Eicher Pro',
                photo: 'assets/images/indian-closed-container.jpg',
                photoTag: 'ISO CLOSED BODY • SXL & MXL',
                photoTitle: '32ft Container Trucks',
                axle: '2 Axle (SXL) / 3 Axle (MXL)',
                payload: '7–9T (SXL) | 15–18T (MXL)',
                dims: '32ft × 8ft × 8ft',
                specialty: 'Weather-proof, tamper-sealed steel containers ideal for e-commerce, FMCG, electronics, pharmaceuticals, white goods, and high-volume palletized cargo.',
                tags: ['WEATHER SEALED', 'HIGH VOLUME', 'E-COMMERCE & FMCG'],
                modalId: 6,
              },
              {
                num: '3. 40ft Trailers & Low-Bed Carriers',
                models: 'Tata Prima 5530.S • Ashok Leyland 5525 • Mahindra Blazo X 55',
                photo: 'assets/images/tata-prima-trailer.jpg',
                photoTag: 'PORT & ODC CONNECTIVITY • 18–22 WHEELER',
                photoTitle: '40ft Flatbed & Semi-Trailers',
                axle: '5 to 6 Axles',
                payload: '28 – 42+ Tonnes',
                dims: '40 Feet (Flat/Low Bed)',
                specialty: 'Direct port-to-plant container movement (20ft/40ft ISO containers), infrastructure girders, turbines, transformers, and Over-Dimensional Cargo (ODC).',
                tags: ['55T GCW', 'SEAPORT TRANSIT', 'ODC & PROJECT CARGO'],
                modalId: 7,
              },
              {
                num: '4. Light & Intermediate Commercial (LCV / ICV)',
                models: 'Tata Ace / Intra • Bolero Pickup • Tata 407 • Eicher Pro 2049 / 2095',
                photo: 'assets/images/eicher-lcv.jpg',
                photoTag: 'REGIONAL & LAST-MILE • 4 TO 6 WHEELER',
                photoTitle: 'LCV (14ft–22ft) & Mini Pickups',
                axle: '2 Axles (4 & 6 Tyre)',
                payload: '1 Ton – 10 Tonnes',
                dims: '7ft – 22ft (Open/Closed)',
                specialty: 'Fast intra-city distribution, part-truckload (PTL) hub consolidation, retail replenishment, and household packers & movers shifting across UP & NCR.',
                tags: ['FAST DISPATCH', 'PTL & MOVERS', 'CITY & REGIONAL'],
                modalId: 2,
              },
            ];

            const FLEET_MATRIX = [
              { img: 'assets/images/tata-ace.jpg',                cat: 'Mini Pickup (Tata Ace / Intra)',     axles: '2 Axle (4 Tyre)',       size: '7–8.5 ft × 5 ft × 5 ft',     cap: '0.75 – 1.5 Ton', best: 'Local city delivery, e-commerce parcels, small retail loads' },
              { img: 'assets/images/tata-ace.jpg',                cat: 'LCV 407 / Light Truck',              axles: '2 Axle (6 Tyre)',       size: '10–12 ft × 6 ft × 6 ft',     cap: '2.5 – 3.5 Ton',  best: 'Short-haul regional distribution, hardware, FMCG crates' },
              { img: 'assets/images/eicher-lcv.jpg',              cat: '14ft / 17ft Eicher LCV',             axles: '2 Axle (6 Tyre)',       size: '14–17 ft × 6.5 ft × 7 ft',   cap: '4.0 – 5.5 Ton',  best: 'Intercity part load (PTL), textiles, packaging, 2BHK shifting' },
              { img: 'assets/images/shade-road.jpg',              cat: '19ft / 20ft ICV Truck',              axles: '2 Axle (6 Tyre)',       size: '19–20 ft × 7 ft × 7.5 ft',   cap: '7.0 – 9.0 Ton',  best: 'Regional full truckload (FTL), pharma, palletized goods' },
              { img: 'assets/images/tata-signa.jpg',              cat: '22ft / 24ft Heavy ICV',              axles: '2–3 Axle (6–10 Tyre)',  size: '22–24 ft × 7.5 ft × 8 ft',   cap: '10 – 16 Ton',    best: 'Dense industrial goods, auto components, manufacturing stock' },
              { img: 'assets/images/indian-closed-container.jpg', cat: '32ft Single-Axle Container (SXL)',   axles: '2 Axle (6 Tyre)',       size: '32 ft × 8 ft × 8.5 ft',      cap: '7.0 – 9.0 Ton',  best: 'High-volume lightweight cargo (electronics, appliances, foam)' },
              { img: 'assets/images/indian-closed-container.jpg', cat: '32ft Multi-Axle Container (MXL)',    axles: '3 Axle (10 Tyre)',      size: '32 ft × 8 ft × 8.5 ft',      cap: '15 – 18 Ton',    best: 'Heavy + high-volume Pan-India FTL, automotive & FMCG hubs' },
              { img: 'assets/images/tata-signa.jpg',              cat: '12 / 14 / 16-Wheeler Multi-Axle',    axles: '4–5 Axle (12–16 Tyre)', size: '24–30 ft × 8 ft (Open)',     cap: '21 – 35 Ton',    best: 'Steel, cement, tiles, heavy raw materials, bulk commodities' },
              { img: 'assets/images/tata-prima-trailer.jpg',      cat: '40ft High-Bed / Low-Bed Trailer',    axles: '5–6 Axle (18–22 Tyre)', size: '40 ft × 8.2 ft (Flat/Low)',  cap: '28 – 42+ Ton',   best: 'Import/Export ISO containers, seaports, heavy machinery, ODC' },
              { img: 'assets/images/indian-reefer-truck.jpg',     cat: 'Refrigerated Reefer Truck',          axles: '2–3 Axle (6–10 Tyre)',  size: '14–32 ft (Insulated)',       cap: '3.0 – 15 Ton',   best: 'Cold-chain pharma, dairy, frozen foods (-25°C to +25°C)' },
            ];

            return (
              <React.Fragment>
                <div
                  className="fleet-slider"
                  onMouseEnter={() => setFleetPaused(true)}
                  onMouseLeave={() => setFleetPaused(false)}
                >
                  <div className="fleet-slider-track">
                    <img key={slide} src={current.src} alt={current.title} className="fleet-slider-img" />
                    <div className="fleet-slider-overlay">
                      <span className="fleet-slider-tag">{current.tag}</span>
                      <div className="fleet-slider-info">
                        <span className="fleet-slider-icon">
                          <SvgIcon name={current.icon} size={24} color="#D95D39" />
                        </span>
                        <div>
                          <strong>{current.title}</strong>
                          <span>{current.sub}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Unified Prev/Next + Pagination Dots Below Photo */}
                  <div className="carousel-unified-controls">
                    <button type="button" className="carousel-unified-btn" onClick={prev} aria-label="Previous vehicle slide">
                      <SvgIcon name="arrowLeft" size={15} color="#FFFFFF" />
                      Prev
                    </button>
                    <div className="carousel-unified-dots" role="tablist" aria-label="Fleet showcase slides">
                      {FLEET_SLIDES.map((s, i) => (
                        <button
                          type="button"
                          key={i}
                          className={`carousel-unified-dot${i === slide ? ' active' : ''}`}
                          onClick={() => setSlide(i)}
                          aria-label={`View ${s.title}`}
                        />
                      ))}
                    </div>
                    <button type="button" className="carousel-unified-btn" onClick={next} aria-label="Next vehicle slide">
                      Next
                      <SvgIcon name="arrowRight" size={15} color="#FFFFFF" />
                    </button>
                  </div>

                  <div className="fleet-slider-thumbs">
                    {FLEET_SLIDES.map((s, i) => (
                      <button key={i} type="button" className={`fleet-thumb-btn${i === slide ? ' active' : ''}`} onClick={() => setSlide(i)} aria-label={s.title}>
                        <img src={s.src} alt={s.title} />
                        <span className="fleet-thumb-icon-badge">
                          <SvgIcon name={s.icon} size={13} color="#D95D39" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Indian Commercial Fleet & Load Capacity Guide (4 Main Categories from PDF) */}
                <div className="pdf-fleet-guide">
                  <div className="pdf-fleet-guide-head">
                    <span className="eyebrow"><span className="eyebrow-line"></span> INDIAN COMMERCIAL FLEET &amp; LOAD CAPACITY GUIDE</span>
                    <h3>All Vehicle Categories &amp; <em>Axle Specifications</em></h3>
                  </div>

                  <div className="pdf-cat-list">
                    {PDF_FLEET_CATEGORIES.map((cat, idx) => {
                      const matchedModal = FLEET_DATA.find(f => f.id === cat.modalId) || FLEET_DATA[0];
                      return (
                        <article className="pdf-cat-card" key={idx}>
                          <div className="pdf-cat-media">
                            <img src={cat.photo} alt={cat.photoTitle} className="pdf-cat-img" />
                            <div className="pdf-cat-media-overlay">
                              <span className="pdf-cat-media-tag">{cat.photoTag}</span>
                              <strong>{cat.photoTitle}</strong>
                            </div>
                          </div>
                          <div className="pdf-cat-body">
                            <h4 className="pdf-cat-title">{cat.num}</h4>
                            <p className="pdf-cat-models">{cat.models}</p>
                            <div className="pdf-cat-specs">
                              <div className="pdf-spec-box">
                                <span>AXLE CONFIG</span>
                                <strong className="geo-num">{cat.axle}</strong>
                              </div>
                              <div className="pdf-spec-box">
                                <span>PAYLOAD CAP.</span>
                                <strong className="geo-num">{cat.payload}</strong>
                              </div>
                              <div className="pdf-spec-box">
                                <span>BODY / DECK</span>
                                <strong className="geo-num">{cat.dims}</strong>
                              </div>
                            </div>
                            <p className="pdf-cat-specialty">
                              <strong>Specialty:</strong> {cat.specialty}
                            </p>
                            <div className="pdf-cat-footer">
                              <div className="pdf-cat-tags">
                                {cat.tags.map((t, tIdx) => (
                                  <span className="service-tag" key={tIdx}>{t}</span>
                                ))}
                              </div>
                              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                <button
                                  type="button"
                                  className="pdf-spec-btn"
                                  onClick={() => setSelectedVehicle(matchedModal)}
                                >
                                  View Specs
                                </button>
                                <a
                                  href={`https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20want%20to%20book%20${encodeURIComponent(cat.num)}.`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="pdf-book-btn"
                                >
                                  Book Now
                                </a>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>

                {/* Complete Indian Fleet Quick-Reference Matrix (All 10 Classes with Indian Photos) */}
                <div className="fleet-matrix-wrap">
                  <div className="fleet-matrix-head">
                    <div>
                      <span className="eyebrow"><span className="eyebrow-line"></span> COMPLETE QUICK-REFERENCE MATRIX</span>
                      <h3>All Commercial Classes &amp; <em>Payload Capacities</em></h3>
                    </div>
                    <span className="service-tag">All 28 States · 8 UTs · 9 Seaports</span>
                  </div>

                  <div className="fleet-matrix-grid">
                    {FLEET_MATRIX.map((row, rIdx) => (
                      <div className="fleet-matrix-row" key={rIdx}>
                        <div className="fleet-matrix-thumb">
                          <img src={row.img} alt={row.cat} />
                        </div>
                        <div className="fleet-matrix-info">
                          <strong className="fleet-matrix-cat">{row.cat}</strong>
                          <span className="fleet-matrix-meta">{row.axles} · {row.size}</span>
                          <p className="fleet-matrix-best">{row.best}</p>
                        </div>
                        <div className="fleet-matrix-right">
                          <span className="fleet-matrix-cap geo-num">{row.cap}</span>
                          <a
                            href={`https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20please%20share%20rates%20for%20${encodeURIComponent(row.cat)}%20(${encodeURIComponent(row.cap)}).`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fleet-matrix-cta"
                          >
                            Book →
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </React.Fragment>
            );
          })()}

          {/* Fleet Standards Trust Cards Underneath Carousel */}
          <div className="fleet-overview-strip">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="eyebrow">PAN-INDIA FLEET CAPABILITY</span>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', color: 'var(--ink)', margin: '4px 0 0' }}>Fleet Standards &amp; Certifications</h3>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="service-tag">150+ Fleet Strength</span>
                <span className="service-tag">All 28 States Covered</span>
                <span className="service-tag">9 Major Ports</span>
              </div>
            </div>
            <div className="fleet-standards-grid">
              {FLEET_STANDARDS.map((std, idx) => (
                <div key={idx} className="fleet-standard-card">
                  <span className="fleet-standard-icon">
                    <SvgIcon name={std.icon} size={22} color="#C2410C" />
                  </span>
                  <h4 className="fleet-standard-title">{std.title}</h4>
                  <p className="fleet-standard-desc">{std.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="gallery-cta-strip">
            <div className="gallery-cta-left">
              <span className="gallery-cta-badge"><SvgIcon name="truck" size={14} color="#C2410C" /> 25+ Vehicles Ready</span>
              <span className="gallery-cta-badge"><SvgIcon name="shield" size={14} color="#C2410C" /> BS-VI Certified</span>
              <span className="gallery-cta-badge"><SvgIcon name="satellite" size={14} color="#C2410C" /> AIS-140 GPS</span>
              <span className="gallery-cta-badge"><SvgIcon name="clock" size={14} color="#C2410C" /> 24/7 Operations</span>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="tel:+919956750380" className="button button-dark">
                <SvgIcon name="phone" size={15} color="#FFFFFF" />
                Call to Book a Vehicle
              </a>
              <a href="https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20need%20a%20vehicle%20booking." target="_blank" rel="noopener noreferrer" className="button button-whatsapp">
                <SvgIcon name="whatsapp" size={15} color="#FFFFFF" />
                WhatsApp 24/7
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Vehicle Specification Modal with Indian Truck Photo */}
      {selectedVehicle && (
        <div className="modal-overlay open" onClick={() => setSelectedVehicle(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--ochre)' }}>INDIAN COMMERCIAL VEHICLE · {selectedVehicle.badge}</span>
                <h3 style={{ fontSize: '1.4rem', color: '#fff', margin: 0 }}>{selectedVehicle.title}</h3>
              </div>
              <button className="modal-close" onClick={() => setSelectedVehicle(null)} aria-label="Close modal">
                <SvgIcon name="close" size={18} color="#FFFFFF" />
              </button>
            </div>
            <div className="modal-body">
              <div style={{ height: '180px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: '16px', border: '1px solid var(--line)', background: '#1c282c' }}>
                <img src={selectedVehicle.image} alt={selectedVehicle.model} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                <strong style={{ fontFamily: 'var(--mono)', color: 'var(--clay)', fontSize: '0.88rem' }}>Standard Model: {selectedVehicle.model}</strong>
                <span className="service-tag">{selectedVehicle.index}</span>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink)', marginBottom: '16px' }}>{selectedVehicle.desc}</p>
              
              <div className="modal-specs-grid">
                <div className="spec-cell">
                  <strong>Payload Capacity</strong>
                  <span>{selectedVehicle.capacity}</span>
                </div>
                <div className="spec-cell">
                  <strong>Dimensions / Bed</strong>
                  <span>{selectedVehicle.dimensions}</span>
                </div>
                <div className="spec-cell">
                  <strong>Recommended Cargo</strong>
                  <span>{selectedVehicle.bestFor}</span>
                </div>
                <div className="spec-cell">
                  <strong>Typical Corridors</strong>
                  <span>{selectedVehicle.routes}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
                <a 
                  href={`https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20want%20to%20book%20the%20${encodeURIComponent(selectedVehicle.title)}%20(${encodeURIComponent(selectedVehicle.capacity)}).%20Please%20share%20availability%20and%20rates.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-whatsapp"
                  style={{ flex: 1, minWidth: '200px' }}
                >
                  Book via WhatsApp (24/7)
                </a>
                <a 
                  href="tel:+919956750380"
                  className="button button-dark"
                >
                  Call Hotline
                </a>
                <button 
                  className="button button-light"
                  onClick={() => setSelectedVehicle(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OUR JOURNEY SECTION — Milestones */}
      <section className="journey-section reveal-on-scroll" id="journey">
        <div className="container-boxed">
          <div className="section-heading" style={{ borderBottomColor: 'rgba(255, 255, 255, 0.1)' }}>
            <div>
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line"></span> OUR JOURNEY &amp; PAN-INDIA NETWORK</div>
              <h2 style={{ color: '#fff' }}>
                From Lucknow Central Hub.<br />
                <em style={{ color: 'var(--ochre)' }}>Connecting Cities &amp; Major Seaports.</em>
              </h2>
            </div>
            <p style={{ maxWidth: '440px', color: '#c9d2d0', fontSize: '0.95rem' }}>
              Since 2016, we have established direct highway corridors linking our Lucknow central operations yard to all 28 states, premier container seaports, and industrial centers.
            </p>
          </div>

          {/* Company Journey Milestones Strip */}
          <div style={{ marginTop: '50px' }}>
            <div className="journey-timeline-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
              <div className="journey-step" style={{ flexDirection: 'column', borderBottom: 'none', borderTop: '2px solid var(--ochre)', paddingTop: '16px' }}>
                <span className="journey-year">2016</span>
                <div className="journey-content">
                  <strong>The Lucknow Beginning</strong>
                  <p>Incorporated under ROC Kanpur (CIN: U63030UP2016PTC084403) with a dedicated regional transport fleet.</p>
                </div>
              </div>
              <div className="journey-step" style={{ flexDirection: 'column', borderBottom: 'none', borderTop: '2px solid var(--ochre)', paddingTop: '16px' }}>
                <span className="journey-year">2018</span>
                <div className="journey-content">
                  <strong>Pan-India Network Expansion</strong>
                  <p>Extended routes to Delhi NCR, Mumbai, Kolkata, and obtained National Permit for multi-state operations.</p>
                </div>
              </div>
              <div className="journey-step" style={{ flexDirection: 'column', borderBottom: 'none', borderTop: '2px solid var(--ochre)', paddingTop: '16px' }}>
                <span className="journey-year">2021</span>
                <div className="journey-content">
                  <strong>Fleet Modernization &amp; BS-VI</strong>
                  <p>Full transition to BS-VI compliant fleet with AIS-140 GPS tracking, FASTag, and ISO-standard cargo containers.</p>
                </div>
              </div>
              <div className="journey-step" style={{ flexDirection: 'column', borderBottom: 'none', borderTop: '2px solid var(--ochre)', paddingTop: '16px' }}>
                <span className="journey-year">2024</span>
                <div className="journey-content">
                  <strong>24/7 Digital Dispatch &amp; Support</strong>
                  <p>Full 24/7 highway assistance, GPS tracking, and pan-India connectivity across 28+ states and 12 vehicle classes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR DIRECTORS SECTION (MCA ROC KANPUR AUTHENTIC INDIAN CONTEXT) */}
      <section className="directors-section reveal-on-scroll" id="directors">
        <div className="container-boxed">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line"></span> BOARD OF DIRECTORS &amp; LEADERSHIP</div>
              <h2>Directorial Leadership.<br /><em>Ground-Level Logistics Mastery.</em></h2>
            </div>
            <p className="heading-aside">
              Incorporated in Lucknow under MCA Registrar of Companies (Kanpur), Shade Transport Private Limited is steered by active directors with comprehensive ground experience across India’s national highways, freight corridors, and statutory GST compliance.
            </p>
          </div>

          <div className="directors-grid">
            {DIRECTORS_DATA.map(director => (
              <article key={director.id} className="director-card">
                <div className="director-header">
                  <div className="director-avatar">
                    {director.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <div className="director-info">
                    <h3>{director.name}</h3>
                    <span className="director-role">{director.role}</span>
                    <span className="director-mca-tag">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                      {director.badge}
                    </span>
                  </div>
                </div>

                <p className="director-bio">{director.bio}</p>

                <div className="director-responsibilities-box">
                  <strong>Key Directorial Portfolios &amp; Oversight:</strong>
                  <ul className="director-responsibilities-list">
                    {director.keyResponsibilities.map((duty, idx) => (
                      <li key={idx}>{duty}</li>
                    ))}
                  </ul>
                </div>

                <div className="director-contact-strip">
                  {(director.phones || [director.phone]).map((num, idx) => (
                    <a key={idx} href={`tel:${num.replace(/\s+/g, '')}`} className="director-contact-btn">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                      {num}
                    </a>
                  ))}
                  <a href={`mailto:${director.email}`} className="director-contact-btn">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    {director.email}
                  </a>
                  <span style={{ fontFamily: 'var(--sans)', fontSize: '0.78rem', color: 'var(--ink-muted)', alignSelf: 'center', marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <SvgIcon name="mapPin" size={14} color="#C2410C" />
                    {director.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED 24/7 SERVICE & ASSISTANCE SECTION */}
      <section className="assistance-section reveal-on-scroll" id="assistance">
        <div className="container-boxed">
          <div className="assistance-badge-strip">
            <span className="assistance-beacon"></span>
            <span className="eyebrow" style={{ margin: 0 }}>
              ROUND-THE-CLOCK OPERATIONAL READINESS · 365 DAYS A YEAR
            </span>
          </div>

          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line"></span> 24/7 SERVICE &amp; ASSISTANCE</div>
              <h2>Always on the road.<br /><em>Never stranded.</em></h2>
            </div>
            <p className="heading-aside">
              Logistics does not stop when the sun sets. Our round-the-clock dispatch room, certified recovery mechanics, and dedicated driver networks ensure non-stop operations day and night.
            </p>
          </div>

          <div className="assistance-grid">
            {/* Card 1 */}
            <div className="assistance-card">
              <div className="assistance-icon-wrap">
                <SvgIcon name="wrench" size={22} color="#C2410C" />
              </div>
              <div className="assistance-card-content">
                <h3>24/7 Highway Breakdown Assistance</h3>
                <p>
                  Immediate on-highway roadside assistance, mobile tire vulcanizing, emergency mechanics, and vehicle towing across Agra-Lucknow, Purvanchal, and national highway corridors.
                </p>
                <span className="assistance-pill">Average Response &lt; 45 Mins</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="assistance-card">
              <div className="assistance-icon-wrap">
                <SvgIcon name="siren" size={22} color="#C2410C" />
              </div>
              <div className="assistance-card-content">
                <h3>24/7 Central Dispatch Control Desk</h3>
                <p>
                  Round-the-clock logistics officers managing real-time vehicle dispatch, driver shift handovers, FASTag toll clearances, and inter-state border compliance.
                </p>
                <span className="assistance-pill">Live Dispatch Coordination</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="assistance-card">
              <div className="assistance-icon-wrap">
                <SvgIcon name="phone" size={22} color="#C2410C" />
              </div>
              <div className="assistance-card-content">
                <h3>24/7 Direct Booking &amp; Helpline</h3>
                <p>
                  Call our direct desk at <strong className="geo-num">+91 9956750380</strong> at any hour of the day or night. Instant vehicle placement for urgent consignments, machinery, or home shifting.
                </p>
                <span className="assistance-pill">Toll-Free &amp; Direct Support</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="assistance-card">
              <div className="assistance-icon-wrap">
                <SvgIcon name="shield" size={22} color="#C2410C" />
              </div>
              <div className="assistance-card-content">
                <h3>24/7 Relief Drivers &amp; Cargo Safety</h3>
                <p>
                  Pre-vetted relay drivers on long-haul routes (e.g. Lucknow to Mumbai / South India) to prevent driver fatigue, maintain transit speed, and ensure zero cargo tampering.
                </p>
                <span className="assistance-pill">100% Safe Transit Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews &amp; Client Feedback */}
      <section className="reviews-section reveal-on-scroll" id="reviews">
        <div className="container-boxed">
          <div className="reviews-top">
            <div>
              <div className="eyebrow"><span className="eyebrow-line"></span> VERIFIED CUSTOMER SATISFACTION</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '2.5rem', color: 'var(--ink)' }}>
                Trusted by Businesses &amp; Families.
              </h2>
            </div>
            <div className="rating-badge">
              <span className="rating-score">4.5</span>
              <div>
                <div className="rating-stars" aria-label="5 out of 5 stars">
                  {[0,1,2,3,4].map(n => <SvgIcon key={n} name="star" size={16} color="#D95D39" filled={true} />)}
                </div>
                <span className="rating-count">Based on 60+ Google Reviews</span>
              </div>
            </div>
          </div>

          <div className="reviews-grid">
            <div className="review-card">
              <div className="review-stars" aria-label="5 stars">
                {[0,1,2,3,4].map(n => <SvgIcon key={n} name="star" size={15} color="#D95D39" filled={true} />)}
              </div>
              <blockquote className="review-quote">
                &ldquo;Good service at cheap price. They handled our commercial goods transport from Lucknow to Kanpur with great efficiency and <strong>on-time delivery</strong>.&rdquo;
              </blockquote>
              <div className="review-author">
                <span className="author-name">Prashant Srivastava</span>
                <span className="author-source">Google Review • Commercial Shipper</span>
              </div>
            </div>

            <div className="review-card">
              <div className="review-stars" aria-label="5 stars">
                {[0,1,2,3,4].map(n => <SvgIcon key={n} name="star" size={15} color="#D95D39" filled={true} />)}
              </div>
              <blockquote className="review-quote">
                &ldquo;Delivered on time with reasonable prices. Their 24/7 helpline <strong>answered immediately</strong> when our vehicle required night dispatch. Highly recommended!&rdquo;
              </blockquote>
              <div className="review-author">
                <span className="author-name">Ankit Mishra</span>
                <span className="author-source">Google Review • Verified Shipper</span>
              </div>
            </div>

            <div className="review-card">
              <div className="review-stars" aria-label="5 stars">
                {[0,1,2,3,4].map(n => <SvgIcon key={n} name="star" size={15} color="#D95D39" filled={true} />)}
              </div>
              <blockquote className="review-quote">
                &ldquo;Nice and good experience with their household packers and movers service. Shifted our complete 3 BHK from Nilmatha to Delhi NCR <strong>safely</strong>.&rdquo;
              </blockquote>
              <div className="review-author">
                <span className="author-name">Sunita Sharma</span>
                <span className="author-source">Google Review • Household Shifting</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="faq-section reveal-on-scroll" id="faq">
        <div className="container-boxed">
          <div className="section-heading" style={{ justifyContent: 'center', textAlign: 'center', flexDirection: 'column', alignItems: 'center' }}>
            <div className="eyebrow"><span className="eyebrow-line"></span> FREQUENTLY ASKED QUESTIONS</div>
            <h2>Clear Answers. Transparent Terms.</h2>
            <p className="heading-aside" style={{ textAlign: 'center', marginTop: '10px' }}>
              Everything you need to know about our 24/7 service, port connectivity, vehicle options, and billing.
            </p>
          </div>

          <div className="faq-list">
            {[
              {
                q: "Do you operate 24 hours a day, 7 days a week?",
                a: "Yes. Shade Transport Private Limited maintains a 24/7 live dispatch desk and highway breakdown assistance network. You can reach our operations coordinators at +91 9956750380 day or night for vehicle bookings, transit updates, or urgent assistance."
              },
              {
                q: "Which seaports and dry ports do you connect from Lucknow?",
                a: "We provide dedicated highway container and trailer logistics connecting Uttar Pradesh to major seaports including JNPT / Nhava Sheva (Mumbai), Mundra Port, Kandla Port, Chennai Port, Visakhapatnam Port, and Kolkata/Haldia Port, as well as Inland Container Depots like ICD Dadri and ICD Kanpur."
              },
              {
                q: "Where is Shade Transport Private Limited based in Lucknow?",
                a: "Our registered corporate office is located at G-1/121, Transport Nagar, Phase 2, Kanpur Road, Lucknow – 226012. Our operational fleet hub and parking yard is located at Nilmatha Cantt, Vijay Nagar, Nilmatha, Lucknow – 226002."
              },
              {
                q: "Do you provide movers and packers services outside of Lucknow?",
                a: "Yes! While our primary packing crew is stationed in Lucknow, we handle interstate household and corporate shifting across 28 states in India with 5-layer bubble packing and dedicated padded vans."
              },
              {
                q: "Is transit insurance and GST invoicing provided?",
                a: "Yes. As a registered corporate logistics provider (CIN: U63030UP2016PTC084403, GSTIN: 09AAXCS2378F1ZO), we provide 100% compliant GST invoices, consignment notes (bilty), and transit insurance coverage upon request."
              }
            ].map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item ${activeFaq === index ? 'active' : ''}`}
              >
                <button 
                  className="faq-question" 
                  onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                  aria-expanded={activeFaq === index}
                >
                  <span>{faq.q}</span>
                  <span className="faq-chevron" style={{ display: 'inline-flex', alignItems: 'center' }}>
                    <SvgIcon name="chevronDown" size={18} color="#C2410C" />
                  </span>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & 24/7 Dispatch Headquarters Section */}
      <section className="contact-section reveal-on-scroll" id="contact">
        <div className="container-boxed contact-grid">
          <div className="contact-info-panel">
            <div className="eyebrow"><span className="eyebrow-line"></span> 24/7 CONTACT &amp; DISPATCH HEADQUARTERS</div>
            <h2>Get in touch.<br /><em>We are ready 24/7.</em></h2>
            <p style={{ color: 'var(--ink-light)', fontSize: '1.02rem', lineHeight: 1.6 }}>
              Connect directly with our Lucknow dispatch controllers for immediate truck assignments, packing crews, or port transport coordination.
            </p>

            <div className="contact-methods">
              <div className="contact-card-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <strong>24/7 Phone &amp; Emergency Highway Helpline</strong>
                  <a href="tel:+919956750380" className="geo-num" style={{ display: 'block', fontWeight: '700', color: 'var(--ink)' }}>+91 9956750380</a>
                  <small style={{ color: 'var(--ink-muted)' }}>Operated 24/7 by on-duty dispatch officers</small>
                </div>
              </div>

              <div className="contact-card-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                </div>
                <div>
                  <strong>24/7 WhatsApp Immediate Support</strong>
                  <a href="https://wa.me/919956750380" target="_blank" rel="noopener noreferrer" className="geo-num" style={{ display: 'block', fontWeight: '700', color: 'var(--clay)' }}>+91 9956750380</a>
                  <small style={{ color: 'var(--ink-muted)' }}>Send route details for immediate confirmation</small>
                </div>
              </div>

              <div className="contact-card-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <strong>Official Email Support</strong>
                  <a href="mailto:shadetransportlko@gmail.com" style={{ display: 'block', color: 'var(--ink)' }}>shadetransportlko@gmail.com</a>
                  <small style={{ color: 'var(--ink-muted)' }}>Corporate tenders &amp; billing inquiries</small>
                </div>
              </div>

              <div className="contact-card-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <strong>Offices in Lucknow</strong>
                  <p style={{ margin: 0, fontWeight: '600' }}>Registered Office: G-1/121, Transport Nagar, Phase 2, Kanpur Road, Lucknow – 226012</p>
                  <p style={{ margin: '4px 0 0', fontSize: '0.85rem' }}>Operations Yard: Nilmatha Cantt, Vijay Nagar, Nilmatha, Lucknow – 226002</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 24/7 Operations Card & Large Interactive Google Map */}
          <div className="contact-support-card">
            <h3>24/7 Dispatch Desk &amp; Location</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-light)', lineHeight: 1.5 }}>
              Our fleet coordinates departures day and night directly from Transport Nagar Phase 2 and Nilmatha Cantt onto the Kanpur Road Highway and Lucknow Ring Road.
            </p>

            <div className="support-banner-247">
              <strong><span className="pulse-dot"></span> 24/7 LIVE ASSISTANCE GUARANTEE</strong>
              <p>
                Whether you need urgent emergency transport at 2 AM or weekend commercial dispatch, our dedicated coordinators are on duty right now.
              </p>
            </div>

            <div className="support-action-buttons">
              <a href="tel:+919956750380" className="button button-dark" style={{ width: '100%', padding: '14px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Call 24/7 Helpline (+91 9956750380)
              </a>
              <a href="https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20need%2024%2F7%20transport%20assistance%20or%20booking." target="_blank" rel="noopener noreferrer" className="button button-whatsapp" style={{ width: '100%', padding: '14px' }}>
                Chat on WhatsApp (+91 9956750380)
              </a>
            </div>

            {/* Large Interactive Google Map */}
            <div className="map-embed-large">
              <iframe 
                src="https://maps.google.com/maps?q=26.7740575,80.89978+(Shade+Transport+Private+Limited)&z=17&output=embed" 
                title="Shade Transport Private Limited - Transport Nagar, Lucknow Location on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <a 
                href="https://www.google.com/maps/dir/26.7740203,80.8998374/Shade+Transport+private+limited,+Parking+No.7,+1ST+FLOOR+,Shop+no+G,+1%2F121,+Transport+Nagar,+Lucknow,+Uttar+Pradesh+226012/@26.7740366,80.89723,17z/data=!3m1!4b1!4m9!4m8!1m1!4e1!1m5!1m1!1s0x399bf9b100217651:0xc8016c2eaabd3bb7!2m2!1d80.89978!2d26.7740575?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="map-open-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <SvgIcon name="mapPin" size={14} color="#C2410C" />
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container-boxed footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand" style={{ marginBottom: '14px' }}>
              <img src="assets/images/shade-logo-mark.png" alt="Shade Transport" width="36" height="32" style={{ filter: 'brightness(1.2)' }} />
              <span className="brand-name" style={{ color: '#fff' }}>shade<span style={{ color: 'var(--ochre)' }}>transport</span></span>
            </a>
            <p>
              Shade Transport Private Limited is a Lucknow-headquartered transport and logistics solutions company providing dependable road freight, container haulage, and household shifting across India with 24/7 highway assistance.
            </p>
            <div className="footer-legal-badge">
              <span><strong>CIN:</strong> U63030UP2016PTC084403</span>
              <span><strong>GSTIN:</strong> 09AAXCS2378F1ZO</span>
              <span><strong>ROC:</strong> Registrar of Companies, Kanpur (UP)</span>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Full Truckload (FTL)</a></li>
              <li><a href="#services">Part Load (PTL Parcel)</a></li>
              <li><a href="#services">Packers &amp; Movers</a></li>
              <li><a href="#journey">Seaport &amp; Dry Port Corridors</a></li>
              <li><a href="#services">Refrigerated Transport</a></li>
              <li><a href="#services">Warehousing Hubs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#top">Home</a></li>
              <li><a href="#fleet">Our Fleet (12 Classes)</a></li>
              <li><a href="#journey">India Map &amp; Ports</a></li>
              <li><a href="#assistance">24/7 Service &amp; Assistance</a></li>
              <li><a href="#reviews">Google Reviews (4.5 Rated)</a></li>
              <li><a href="#directors">Our Directors (Leadership)</a></li>
              <li><a href="#faq">Frequently Asked Questions</a></li>
              <li><a href="#contact">Contact &amp; Map</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">24/7 Operations Desk</h4>
            <div style={{ fontSize: '0.85rem', color: '#c0cac7', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>24/7 Helpline:</strong>
                <a href="tel:+919956750380" style={{ color: 'var(--ochre)', fontWeight: 'bold' }}>+91 9956750380</a>
              </div>
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>WhatsApp:</strong>
                <a href="https://wa.me/919956750380" target="_blank" rel="noopener noreferrer" style={{ color: '#25d366' }}>+91 9956750380</a>
              </div>
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Email:</strong>
                <a href="mailto:shadetransportlko@gmail.com" style={{ color: 'var(--ochre)' }}>shadetransportlko@gmail.com</a>
              </div>
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Lucknow Locations:</strong>
                G-1/121, Transport Nagar Phase 2 &amp; Nilmatha Cantt
              </div>
            </div>
          </div>
        </div>

        <div className="container-boxed footer-bottom">
          <span>© 2016 - 2026 Shade Transport Private Limited. All Rights Reserved.</span>
          <span>24/7 Pan-India Transport &amp; Port Network · Lucknow, Uttar Pradesh</span>
          <a href="#top" className="back-to-top-btn">
            BACK TO TOP ↑
          </a>
        </div>
      </footer>

      {/* Floating Dual Call / WhatsApp Dock */}
      <div className="floating-dual-dock" role="complementary" aria-label="Instant Contact Options">
        <a href="tel:+919956750380" className="dock-call-btn" title="Call 24/7 Transport Hotline">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span>Call 9956750380</span>
        </a>
        <a 
          href="https://wa.me/919956750380?text=Hi%20Shade%20Transport%2C%20I%20need%2024%2F7%20transport%20assistance%20or%20booking." 
          className="dock-whatsapp-btn"
          target="_blank"
          rel="noopener noreferrer"
          title="24/7 WhatsApp Dispatch Desk"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          <span>WhatsApp 24/7</span>
        </a>
      </div>
    </div>
  );
}

// Mount React 18 Application
const domNode = document.getElementById('root');
if (domNode) {
  const root = ReactDOM.createRoot(domNode);
  root.render(<ShadeTransportApp />);
}
