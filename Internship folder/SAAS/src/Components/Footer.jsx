function Footer() {
    return(
            // <!-- ================= FOOTER ================= -->

    <footer className="footer">

        <div className="container footer-grid">

            <div className="footer-brand">

                <a href="#" className="logo">
                    <span className="logo-mark">⚜</span>
                    <span>whitespace</span>
                </a>

                <p>
                    Whitepace is the simple workspace for
                    teams that want to get more done.
                </p>

            </div>


            <div className="footer-column">

                <h4>Product</h4>

                <a href="#">Overview</a>
                <a href="#">Pricing</a>
                <a href="#">Customer Stories</a>

            </div>


            <div className="footer-column">

                <h4>Resources</h4>

                <a href="#">Help Center</a>
                <a href="#">Blog</a>
                <a href="#">Tutorials</a>
                <a href="#">Community</a>

            </div>


            <div className="footer-column">

                <h4>Company</h4>

                <a href="#">About Us</a>
                <a href="#">Careers</a>
                <a href="#">Contact</a>
                <a href="#">Partners</a>

            </div>


            <div className="footer-column">

                <h4>Try Today</h4>

                <p>
                    Start working smarter today.
                </p>

                <a href="#" className="btn">
                    Get Started →
                </a>

            </div>

        </div>


        <div className="footer-bottom container">

            <p>
                © 2026 Whitepace. All rights reserved.
            </p>

            <div>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
                <a href="#">Cookies</a>
            </div>

        </div>

    </footer>

    );
}

export default Footer;