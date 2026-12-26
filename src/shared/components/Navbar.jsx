import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { menuNavigation as navigation } from '../../content/navigation';
import logoImage from '../../../images/mithson-logo/Mithson-logo.webp';
import './Navbar.css';

/* One icon per top-level menu item. Phone drawer only: CSS hides them above 640px. */
const NAV_ICONS = {
  Company: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21h18M5 21V7l7-4 7 4v14" /><path d="M9 21v-5h6v5" /><path d="M9 11h.01M15 11h.01" />
    </svg>
  ),
  Products: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 16V8l-9-5-9 5v8l9 5 9-5z" /><path d="M3.3 7.3 12 12l8.7-4.7M12 12v9.5" />
    </svg>
  ),
  Capabilities: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1" />
    </svg>
  ),
  Resources: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z" /><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
    </svg>
  ),
  Career: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18" />
    </svg>
  ),
  'Enquire Now': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4L3 21l1.1-9A8.4 8.4 0 1 1 21 11.5z" /><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </svg>
  ),
};

function ChevronIcon({ open }) {
  return (
    <svg
      width="12" height="12" viewBox="0 0 12 12"
      style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
      aria-hidden="true"
    >
      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* A product in the Products drop-down. With types, they open in a small box beside the panel,
   so the panel itself stays the same size. Hover, keyboard and the arrow button all open it. */
// Custom Manufacturing sits alone on the first line of the Products menu; the products are listed below it
const CUSTOM_PATH = '/products/custom-manufacturing';

function ProductRow({ product, side, open, setOpenRow, onPick }) {
  const label = product.menuLabel ?? product.label;
  const id = product.path ?? label;
  // a mouse has already opened it by hovering; a tap or the keyboard toggles it
  const toggle = (e) => setOpenRow(open && (e.detail === 0 || window.matchMedia('(hover: none)').matches) ? null : id);
  const link = product.path
    ? <Link to={product.path} className="dropdown-link" role="menuitem" onClick={onPick}>{label}</Link>
    : <button type="button" className="dropdown-link" aria-expanded={open} onClick={toggle}>{label}</button>;
  if (!product.types) return link;
  return (
    <div
      className={`dropdown-row${open ? ' is-open' : ''}`}
      onMouseEnter={() => setOpenRow(id)}
      onMouseLeave={() => setOpenRow(null)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenRow(null); }}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpenRow(null); }}
    >
      {link}
      <button
        type="button"
        className="dropdown-more"
        aria-label={`Show ${label} types`}
        aria-expanded={open}
        tabIndex={product.path ? undefined : -1}
        onClick={toggle}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d={side === 'left' ? 'M8 2L4 6l4 4' : 'M4 2l4 4-4 4'} stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className={`dropdown-fly dropdown-fly--${side}`}>
          <div className="dropdown-fly-card">
            <span className="dropdown-group-label">{label}</span>
            {product.types.map((t) => (
              <Link key={t.label} to={t.to} className="dropdown-link" role="menuitem" onClick={onPick}>{t.label}</Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MegaMenuItem({ item, onClose, isNavbarHidden }) {
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const [openRow, setOpenRow] = useState(null);
  const hasChildren = item.children && item.children.length > 0;
  const location = useLocation();
  const isActive = (item.activePaths ?? [item.path]).some((p) => location.pathname.startsWith(p));
  const timerRef = useRef(null);
  const navItemRef = useRef(null);

  // Close when tapping outside
  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (e) => {
      if (navItemRef.current && !navItemRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [open]);

  // Close dropdown immediately when user scrolls the page
  useEffect(() => {
    if (!open) return;
    const handleScroll = () => {
      setOpen(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [open]);

  // Close dropdown when navbar hides on scroll down
  useEffect(() => {
    if (isNavbarHidden) {
      setOpen(false);
    }
  }, [isNavbarHidden]);

  const handleMouseEnter = () => {
    // Only apply hover if not a touch device
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    clearTimeout(timerRef.current);
    if (hasChildren) setOpen(true);
  };

  const handleMouseLeave = () => {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    timerRef.current = setTimeout(() => { pinned.current = false; setOpen(false); }, 10);
  };

  // A click keeps the menu open and a second click closes it, even if hovering opened it first
  const handleClick = () => {
    clearTimeout(timerRef.current);
    const close = open && pinned.current;
    pinned.current = !close;
    setOpen(!close);
  };

  return (
    <li
      ref={navItemRef}
      className={`nav-item${isActive ? ' nav-item--active' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}
    >
      {hasChildren ? (
        // a heading that only opens its list; it is not a page of its own
        <button type="button" className="nav-link" aria-haspopup="true" aria-expanded={open} onClick={handleClick}>
          {item.label}
          <ChevronIcon open={open} />
        </button>
      ) : (
        <Link to={item.path} className="nav-link">{item.label}</Link>
      )}

      <AnimatePresence>
        {open && hasChildren && (
          <motion.div
            className={`dropdown ${item.label === 'Products' ? 'dropdown--grid' : ''} ${item.label !== 'Products' && item.children.some(c => c.children) ? 'dropdown--wide' : ''}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="menu"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {item.label === 'Products' ? (
              // Special 2-column grid layout for Products, with grouped links first
              <>
                {item.children.filter((child) => child.children).map((group) => (
                  <div key={group.path} className="dropdown-feature">
                    <span className="dropdown-group-label">{group.label}</span>
                    <div className="dropdown-grid-inner">
                      {group.children.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className="dropdown-link"
                          role="menuitem"
                          onClick={() => { setOpen(false); onClose?.(); }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                {item.children.filter((child) => child.path === CUSTOM_PATH).map((child) => (
                  <div key={child.path} className="dropdown-feature">
                    <Link to={child.path} className="dropdown-link" role="menuitem" onClick={() => { setOpen(false); onClose?.(); }}>{child.label}</Link>
                  </div>
                ))}
                <div className="dropdown-grid-inner">
                  {item.children.filter((child) => !child.children && child.path !== CUSTOM_PATH).map((child, i) => (
                    <ProductRow
                      key={child.path ?? child.label}
                      product={child}
                      side={i % 2 ? 'right' : 'left'}
                      open={openRow === (child.path ?? child.label)}
                      setOpenRow={setOpenRow}
                      onPick={() => { setOpenRow(null); setOpen(false); onClose?.(); }}
                    />
                  ))}
                </div>
              </>
            ) : (
              item.children.map((child) =>
                child.children ? (
                  <div key={child.path} className="dropdown-group">
                    <span className="dropdown-group-label">{child.label}</span>
                    {child.children.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className="dropdown-link"
                        role="menuitem"
                        onClick={() => { setOpen(false); onClose?.(); }}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={child.path}
                    to={child.path}
                    className="dropdown-link"
                    role="menuitem"
                    onClick={() => { setOpen(false); onClose?.(); }}
                  >
                    {child.label}
                  </Link>
                )
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mobileType, setMobileType] = useState(null);
  // the glass drawer, its swipe and the scroll lock belong to phones only
  const [isPhone, setIsPhone] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches
  );
  const location = useLocation();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const onChange = (e) => setIsPhone(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Prevent rapid-click router freeze by disabling navbar clicks during page transition
  useEffect(() => {
    setIsTransitioning(true);
    const t = setTimeout(() => setIsTransitioning(false), 500);
    return () => clearTimeout(t);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    let lastScrollY = window.scrollY;
    
    const handler = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          setScrolled(currentScrollY > 20);
          const atPageEnd = currentScrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

          // Keep the bar off the footer on the last screen
          // product pages keep the bar on their first two views (useScreenSteps.js)
          const keep = document.documentElement.classList.contains('keep-menu');
          if (!keep && currentScrollY > 80 && (atPageEnd || currentScrollY > lastScrollY)) {
            setHidden(true); // scrolling down
          } else if (keep || currentScrollY < lastScrollY || currentScrollY <= 80) {
            setHidden(false); // scrolling up
          }
          
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile nav on route change
  useEffect(() => { setMobileOpen(false); setMobileExpanded(null); }, [location.pathname]);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, []);

  // Phones only: the page behind the drawer holds still, so only the drawer scrolls
  useEffect(() => {
    if (!mobileOpen || !isPhone) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [mobileOpen, isPhone]);

  return (
    <div style={{ pointerEvents: isTransitioning ? 'none' : 'auto' }}>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}${mobileOpen ? ' navbar--open' : ''}${hidden && !mobileOpen ? ' navbar--hidden' : ''}`} role="banner">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo" aria-label="Mithson Sealing Solutions — Home" onClick={closeMobile}>
            <img loading="lazy" src={logoImage} alt="Mithson Sealing Solutions" className="logo-image" />
          </Link>

          {/* Desktop navigation */}
          <nav className="navbar-nav" aria-label="Primary navigation">
            <ul className="nav-list" role="list">
              {navigation.map((item) => (
                <MegaMenuItem key={item.path} item={item} isNavbarHidden={hidden} />
              ))}
            </ul>
          </nav>

          <div className="navbar-cta">
            <Link to="/book-a-meeting" className="btn btn-primary btn--sm" id="nav-book-meeting-cta">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M8 3v4M16 3v4M3 10h18" />
              </svg>
              Book a Meeting
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`hamburger${mobileOpen ? ' hamburger--open' : ''}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            id="nav-hamburger"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            className="mobile-nav"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            drag={isPhone ? 'x' : false}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.5 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 80 || info.velocity.x > 500) closeMobile();
            }}
            aria-label="Mobile navigation"
          >
            <div className="mobile-nav-inner">
              <p className="mobile-nav-count">Menu: {navigation.length}</p>
              {navigation.map((item) => (
                <div key={item.path} className="mobile-nav-group">
                  <button
                    className={`mobile-nav-trigger${location.pathname.startsWith(item.path) ? ' mobile-nav-trigger--current' : ''}`}
                    onClick={() =>
                      setMobileExpanded((v) => (v === item.path ? null : item.path))
                    }
                    aria-expanded={mobileExpanded === item.path}
                  >
                    <span className="mobile-nav-icon" aria-hidden="true">{NAV_ICONS[item.label]}</span>
                    {item.children?.length > 0
                      ? <span className="mobile-nav-label">{item.label}</span>
                      : <Link to={item.path} onClick={closeMobile}>{item.label}</Link>}
                    {item.children?.length > 0 && (
                      <ChevronIcon open={mobileExpanded === item.path} />
                    )}
                  </button>
                  <AnimatePresence>
                    {mobileExpanded === item.path && item.children?.length > 0 && (
                      <motion.div
                        className="mobile-nav-children"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        {item.children.map((child) =>
                          child.children ? (
                            <div key={child.path}>
                              <span className="mobile-nav-group-label">{child.label}</span>
                              {child.children.map((sub) => (
                                <Link key={sub.path} to={sub.path} className="mobile-nav-link" onClick={closeMobile}>
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          ) : child.types ? (
                            <div key={child.path ?? child.label}>
                              <div className="mobile-nav-row">
                                {child.path ? (
                                  <Link to={child.path} className="mobile-nav-link" onClick={closeMobile}>
                                    {child.menuLabel ?? child.label}
                                  </Link>
                                ) : (
                                  <button
                                    type="button"
                                    className="mobile-nav-link"
                                    aria-expanded={mobileType === child.label}
                                    onClick={() => setMobileType((v) => (v === child.label ? null : child.label))}
                                  >
                                    {child.label}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="mobile-nav-more"
                                  aria-label={`Show ${child.menuLabel ?? child.label} types`}
                                  aria-expanded={mobileType === (child.path ?? child.label)}
                                  tabIndex={child.path ? undefined : -1}
                                  onClick={() => setMobileType((v) => (v === (child.path ?? child.label) ? null : child.path ?? child.label))}
                                >
                                  <ChevronIcon open={mobileType === (child.path ?? child.label)} />
                                </button>
                              </div>
                              {mobileType === (child.path ?? child.label) && (
                                <div className="mobile-nav-types">
                                  {child.types.map((t) => (
                                    <Link key={t.label} to={t.to} className="mobile-nav-link" onClick={closeMobile}>{t.label}</Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <Link key={child.path} to={child.path} className="mobile-nav-link" onClick={closeMobile}>
                              {child.label}
                            </Link>
                          )
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <Link to="/book-a-meeting" className="btn btn-primary mobile-nav-cta" onClick={closeMobile} id="mobile-nav-cta">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M8 3v4M16 3v4M3 10h18" />
                </svg>
                Book a Meeting
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMobile}
            onWheel={isPhone ? closeMobile : undefined}
            onTouchMove={isPhone ? closeMobile : undefined}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
