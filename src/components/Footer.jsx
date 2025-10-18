
export default function Footer () {
    return (
        <footer className="talrn-footer">
            <div className="footer-content container">
                <div className="footer-top">
                    <section className="footer-section">
                        <img src="/imgs/aug-logo-2.png" alt="" />
                        <img src="/imgs/play_store.svg" alt="" />
                    </section>
                    <section className="footer-section">
                        <h3>Information</h3>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Our Story</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </section>
                    <section className="footer-section">
                        <h3>AugmntX</h3>
                        <ul>
                            <li><a href="#">View iOS Profiles</a></li>
                            <li><a href="#">Discover</a></li>
                        </ul>
                    </section>
                    <section className="footer-section">
                        <h3>Vendor</h3>
                        <ul>
                            <li><a href="#">Apply As Vendor</a></li>
                            <li><a href="#">Vendor Login</a></li>
                            <li><a href="#">Get Verified</a></li>
                            <li><a href="#">Remote Jobs</a></li>
                            <li><a href="#">Resources</a></li>
                        </ul>
                    </section>
                </div>
                
                <div className="footer-bottom">
                    <p>© 2022 - {new Date().getFullYear()} AugmntX - Labor Omnia Vincit ⚡ by <a href="#">SuperLabs</a></p>
                    <div className="footer-legal">
                        <a href="#">Terms of Use</a>
                        <a href="#">Privacy Policy</a>
                    </div>
                </div>
                
            </div>
        </footer>
    )
}