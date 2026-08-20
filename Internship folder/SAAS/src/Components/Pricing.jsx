function Pricing() {
    return(
                <section className="section pricing-section" id="pricing">

            <div className="container">

                <div className="section-heading">

                    <h2>
                        Choose Your Plan
                    </h2>

                    <p>
                        Whether you're a small team or a growing company,
                        choose the plan that works for you.
                    </p>

                </div>


                <div className="pricing-grid">

                    {/* <!-- Free --> */}
                    <article className="pricing-card">

                        <h3>Free</h3>

                        <div class="price">
                            $0
                        </div>

                        <p className="price-description">
                            For individuals getting started.
                        </p>

                        <ul>
                            <li>✓ Access to basic features</li>
                            <li>✓ Unlimited projects</li>
                            <li>✓ Basic collaboration</li>
                            <li>✓ 1 GB storage</li>
                        </ul>

                        <a href="#" className="outline-btn">
                            Get Started
                        </a>

                    </article>


                    {/* <!-- Personal --> */}
                    <article className="pricing-card popular">

                        <div className="popular-label">
                            POPULAR
                        </div>

                        <h3>Personal</h3>

                        <div class="price">
                            $11.99
                        </div>

                        <p className="price-description">
                            For individuals and small teams.
                        </p>

                        <ul>
                            <li>✓ Everything in Free</li>
                            <li>✓ Advanced collaboration</li>
                            <li>✓ Unlimited storage</li>
                            <li>✓ Priority support</li>
                            <li>✓ Team management</li>
                        </ul>

                        <a href="#" className="btn">
                            Get Started
                        </a>

                    </article>


                    {/* <!-- Organization --> */}
                    <article className="pricing-card">

                        <h3>Organization</h3>

                        <div className="price">
                            $49.99
                        </div>

                        <p className="price-description">
                            For growing organizations.
                        </p>

                        <ul>
                            <li>✓ Everything in Personal</li>
                            <li>✓ Enterprise controls</li>
                            <li>✓ Advanced security</li>
                            <li>✓ Dedicated support</li>
                        </ul>

                        <a href="#" className="outline-btn">
                            Get Started
                        </a>

                    </article>

                </div>

            </div>

        </section>

    );   
}

export default Pricing;