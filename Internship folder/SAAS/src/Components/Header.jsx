function Header() {
    return (
        <header className="header">

                {/* Logo */}
                <a href="#" className="logo">
                    <span className="logo-mark">⚜</span>
                    <span>whitespace</span>
                </a>

                {/* Mobile menu */}
                <input type="checkbox" id="menu-toggle" />

                <label htmlFor="menu-toggle" className="menu-button">
                    <span></span>
                    <span></span>
                    <span></span>
                </label>

                {/* Navigation */}
                <nav className="navigation">
                    <a href="#products">
                        Products <span>▶</span>
                    </a>

                    <a href="#solutions">
                        Solutions <span>▶</span>
                    </a>

                    <a href="#resources">
                        Resources <span>▶</span>
                    </a>

                    <a href="#pricing">
                        Pricing <span>▶</span>
                    </a>
                </nav>

                {/* Login and Sign Up buttons */}
                <div className="nav-buttons">
                    <a href="#" className="login-btn">
                        Login
                    </a>

                    <a href="#" className="signup-btn">
                        Try whitepace Free →
                    </a>

            </div>
        </header>
    );
}

export default Header;