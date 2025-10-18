
import { useState, useEffect } from 'react'


export default function Header () {
    const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') setIsMobileOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <header>
            <nav className="navbar-container">
                <div className="container">
                    <a href="#" className="navbar-logo">
                        <img src="/imgs/AugmntX-Logo.png" alt="Talrn Logo" /> 
                    </a>
                    <button
                        className="navbar-toggle"
                        aria-label="Open navigation"
                        onClick={() => setIsMobileOpen(true)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    <div className="navbar-main">
                        <ul className="navbar-links">
                            <li><a href="#">Why</a></li>
                            <li 
                                className="dropdown-item"
                                onMouseEnter={() => setIsIndustriesOpen(true)}
                                onMouseLeave={() => setIsIndustriesOpen(false)}
                            >
                                <a className="dropdown-toggle" href="#">Industries <span>{">"}</span></a>
                                {isIndustriesOpen && (
                                    <div className="dropdown-menu">
                                        <a href="#">Travel</a>
                                        <a href="#">Automotive</a>
                                        <a href="#">Banking</a>
                                        <a href="#">Capital Markets</a>
                                        <a href="#">Healthcare</a>
                                        <a href="#">Digital Commerce</a>
                                        <div className="dropdown-divider"></div>
                                        <a href="#">View all</a>
                                    </div>
                                )}
                            </li>
                            <li><a href="#">Find Dev</a></li>
                            <li><a href="#">Remote Jobs</a></li>
                        </ul>
                        <div className="navbar-actions">
                            <button className="btn-hire">Hire Dev</button>
                            <a href="#" className="navbar-login">Login</a>
                        </div>
                    </div>
                </div>
            </nav>


            <div className={`mobile-drawer ${isMobileOpen ? 'open' : ''}`} role="dialog" aria-modal="true">
                <div className="drawer-header">
                    <a href="#" onClick={() => setIsMobileOpen(false)} className="navbar-logo">
                        <img src="/imgs/aug-logo-2.png" alt="Talrn Logo" />
                    </a>
                    <button className="drawer-close" aria-label="Close menu" onClick={() => setIsMobileOpen(false)}>×</button>
                </div>

                <nav className="drawer-nav">
                    <ul>
                        <li><a href="#" onClick={() => setIsMobileOpen(false)}>Why</a></li>
                        <li className="dropdown-item">
                            <a
                                className="dropdown-toggle"
                                href="#"
                                onClick={e => {
                                    e.preventDefault();
                                    setIsMobileDropdownOpen(v => !v);
                                }}
                                aria-expanded={isMobileDropdownOpen}
                            >
                                Industries <span>{">"}</span>
                            </a>
                            {isMobileDropdownOpen && (
                                <div className="dropdown-menu" style={{position: 'static', boxShadow: 'none', background: '#23272f', color: '#fff'}}>
                                    <a href="#">Travel</a>
                                    <a href="#">Automotive</a>
                                    <a href="#">Banking</a>
                                    <a href="#">Capital Markets</a>
                                    <a href="#">Healthcare</a>
                                    <a href="#">Digital Commerce</a>
                                    <div className="dropdown-divider"></div>
                                    <a href="#">View all</a>
                                </div>
                            )}
                        </li>
                    </ul>
                    <li><a href="#" onClick={() => setIsMobileOpen(false)}>Find Dev</a></li>
                    <li><a href="#" onClick={() => setIsMobileOpen(false)}>Remote Jobs</a></li>
                    <li><a href="#" onClick={() => setIsMobileOpen(false)}>Login</a></li>
                    <ul className="hire-dev">
                        <li><a href="#" onClick={() => setIsMobileOpen(false)}>Hire Dev</a></li>
                        <li><a href='#'>hello@augmntx.com</a></li>
                        <li><a href='#'>+91 982 004 5154 </a></li>
                    </ul>
                </nav>
            </div>

            {isMobileOpen && <div className="mobile-overlay" onClick={() => setIsMobileOpen(false)} aria-hidden="true"></div>}
        </header>
    )
}