const capabilities = [
  { number: "01", title: "Structural analysis", text: "Explore beam behaviour, support reactions and loading conditions through a clear calculation workflow.", status: "Prototype available", symbol: "⌁" },
  { number: "02", title: "Shear force & bending moment", text: "Visualise internal actions and connect diagrams to the equilibrium equations behind them.", status: "Prototype available", symbol: "∿" },
  { number: "03", title: "Stress & section properties", text: "Work with section dimensions and material properties to investigate engineering stresses.", status: "Prototype available", symbol: "σ" },
  { number: "04", title: "Further engineering disciplines", text: "Additional tools for machine design, thermodynamics, fluid mechanics and manufacturing are planned.", status: "Roadmap", symbol: "＋" },
];

const studentBenefits = [
  "Step-by-step calculation explanations",
  "Visual loading and structural diagrams",
  "Support and loading configurations",
  "A learning-focused engineering workflow",
];

const businessBenefits = [
  "Structured engineering calculation workflows",
  "Project records and calculation history (planned)",
  "Technical report exports (planned)",
  "Tools designed to grow with engineering teams",
];

export default function Home() {
  return (
    <main>
      <div className="topline"><span className="status-dot" /> SOUTH AFRICAN ENGINEERING TECHNOLOGY</div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="EngineerAI home">
          <span className="brand-mark">E</span>
          <span className="brand-name">Engineer<span>AI</span><small>TECHNOLOGIES</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="/student/">Students</a>
          <a href="/business/">Business</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="/account/">Sign in / Register <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span /> ENGINEERING. MADE CLEARER.</div>
          <h1>Engineering insight for <em>better work.</em></h1>
          <p className="hero-lede">We are building practical digital engineering tools that make calculations easier to explore, understand and apply — for students and professionals.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#capabilities">Explore our capabilities <span>→</span></a>
            <a className="button button-outline" href="#about">About the company</a>
          </div>
          <div className="hero-note"><span>01</span> South Africa first <i /> <span>02</span> Built for wider access</div>
        </div>
        <div className="engineering-visual" aria-label="Illustrative beam analysis showing a simply supported beam under a central point load">
          <div className="visual-heading"><span>ENGINEERAI / STRUCTURAL ANALYSIS</span><span className="visual-status"><i /> EXAMPLE MODEL</span></div>
          <div className="model-title"><div><small>LOAD CASE 01</small><strong>Simply supported beam</strong></div><span>STATIC</span></div>
          <div className="beam-diagram">
            <div className="beam"></div>
            <div className="support support-left"></div><div className="support support-right"></div>
            <div className="force"><span>10 kN</span><i></i></div>
            <div className="span-label"><span>2.0 m</span><span>2.0 m</span></div>
          </div>
          <div className="results">
            <div><small>REACTION A</small><strong>5.00 <i>kN</i></strong><span>↑ Vertical</span></div>
            <div><small>REACTION B</small><strong>5.00 <i>kN</i></strong><span>↑ Vertical</span></div>
            <div className="result-emphasis"><small>MAX. BENDING MOMENT</small><strong>10.00 <i>kN·m</i></strong><span>At mid-span</span></div>
          </div>
          <div className="moment-diagram">
            <div className="diagram-title"><span>BENDING MOMENT DIAGRAM</span><span>kN·m</span></div>
            <div className="moment-plot"><div className="zero-line"></div><div className="moment-fill"></div><span>10.00</span></div>
          </div>
          <div className="visual-foot"><span><i /> ILLUSTRATIVE CALCULATION</span><span>4.0 m span · 10 kN central load</span></div>
          <div className="visual-stamp">ENGINEERING<br/>WITH CLARITY</div>
        </div>
      </section>

      <section className="principles">
        <div><b>01</b><span>Calculate with purpose</span></div>
        <div><b>02</b><span>Visualise the behaviour</span></div>
        <div><b>03</b><span>Understand the result</span></div>
      </section>

      <section className="section content-section" id="capabilities">
        <div className="section-intro">
          <div><div className="eyebrow">WHAT WE ARE BUILDING</div><h2>Digital tools grounded<br/>in <em>engineering principles.</em></h2></div>
          <p>EngineerAI is developing a growing suite of engineering tools, beginning with structural beam analysis and calculation explanations.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <div className="card-meta"><span>{item.number}</span><span>↗</span></div>
              <div className="capability-symbol">{item.symbol}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="card-status"><i />{item.status}</div>
            </article>
          ))}
        </div>
        <p className="section-footnote">Availability labels describe the current development stage. Features marked as planned are not yet offered as production services.</p>
      </section>

      <section className="audience-section" id="students">
        <div className="audience-layout">
          <div className="audience-copy">
            <div className="eyebrow">FOR ENGINEERING STUDENTS</div>
            <h2>Build understanding.<br/><em>Strengthen confidence.</em></h2>
            <p>Engineering education is about more than reaching a numerical answer. EngineerAI is being designed to help students follow the method, interpret diagrams and understand why each step matters.</p>
            <ul>{studentBenefits.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
            <a className="text-link" href="/student/">Explore student access <span>→</span></a>
          </div>
          <div className="learning-card">
            <div className="learning-top"><span>LEARNING WORKFLOW / 01</span><span>EXAMPLE</span></div>
            <div className="learning-label">VERTICAL EQUILIBRIUM</div>
            <h3>Determine the support reactions</h3>
            <div className="equation"><small>START WITH THE EQUILIBRIUM CONDITION</small><strong>ΣFᵧ = 0</strong><p>Rₐ + Rᵦ − 10 = 0</p></div>
            <div className="equation secondary"><small>TAKE MOMENTS ABOUT SUPPORT A</small><strong>ΣMₐ = 0</strong><p>Rᵦ × 4 − 10 × 2 = 0</p></div>
            <div className="learning-result"><span>RESULT</span><strong>Rₐ = 5 kN&nbsp;&nbsp; Rᵦ = 5 kN</strong></div>
            <p className="learning-caption">Illustrative worked example for learning purposes.</p>
          </div>
        </div>
      </section>

      <section className="section business-section" id="business">
        <div className="business-panel">
          <div className="business-copy">
            <div className="eyebrow light">FOR ENGINEERING BUSINESSES</div>
            <h2>Tools for more<br/><em>consistent workflows.</em></h2>
            <p>We aim to help engineering teams organise calculations and work through technical problems with clear, repeatable digital processes.</p>
            <ul>{businessBenefits.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
            <a className="button button-light" href="/business/">Explore business access <span>→</span></a>
          </div>
          <div className="business-graphic">
            <div className="graphic-head"><span>ENGINEERING WORKSPACE</span><span>CONCEPT</span></div>
            <div className="graphic-number">01<small>CONNECTED CALCULATION WORKFLOW</small></div>
            <div className="graphic-line"></div>
            <div className="graphic-row"><span><i className="blue-dot"></i> Analysis setup</span><b>INPUT</b></div>
            <div className="graphic-row"><span><i className="green-dot"></i> Calculation process</span><b>METHOD</b></div>
            <div className="graphic-row"><span><i className="gold-dot"></i> Results & review</span><b>OUTPUT</b></div>
            <div className="graphic-caption">A foundation for future professional tools</div>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-inner">
          <div className="about-index">ENGINEERAI TECHNOLOGIES / COMPANY PROFILE</div>
          <div className="about-grid">
            <h2>Practical engineering.<br/><em>Thoughtful technology.</em></h2>
            <div>
              <p><strong>EngineerAI Technologies (Pty) Ltd</strong> is a South African engineering technology venture focused on developing accessible digital tools for engineering learning, analysis and professional workflows.</p>
              <p>Our approach brings engineering principles and software together: making technical processes more visual, structured and easier to follow.</p>
              <div className="about-values"><span>ENGINEERING-LED</span><span>TECHNOLOGY-ENABLED</span><span>BUILT TO GROW</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-section" id="pricing">
        <div className="section-intro pricing-intro">
          <div><div className="eyebrow">ACCESS & PRICING</div><h2>Designed around<br/><em>different users.</em></h2></div>
          <p>Our initial pricing direction is focused on accessible student use and tailored business access in South Africa.</p>
        </div>
        <div className="pricing-grid">
          <article className="price-card">
            <div className="price-kicker">STUDENT ACCESS</div><h3>For the next generation of engineers.</h3>
            <div className="price"><strong>R40</strong><span>/ month</span></div>
            <p>Proposed introductory price. Student verification is intended before access is granted.</p>
            <div className="price-rule"></div>
            <ul>{studentBenefits.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
            <div className="price-foot">Annual option under consideration: R400 / year.</div><a className="text-link" href="/account/">Choose student access →</a>
          </article>
          <article className="price-card business-price">
            <div className="price-kicker">BUSINESS ACCESS</div><h3>For teams with professional requirements.</h3>
            <div className="price"><strong>Custom</strong></div>
            <p>Business pricing will be based on team size, tools and workflow requirements.</p>
            <div className="price-rule"></div>
            <ul>{businessBenefits.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
            <div className="price-foot">Business plans are being developed.</div><a className="text-link" href="/account/">Choose business access →</a>
          </article>
        </div>
        <p className="pricing-note">Indicative pricing only. Online registration, subscriptions and payments are not yet available. No payment should be made through this preview website.</p>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="eyebrow light">START A CONVERSATION</div>
          <h2>Let's move engineering<br/><em>forward, together.</em></h2>
          <p>Interested in the platform, student access or future business solutions? The public enquiry channels are being prepared for launch.</p>
          <a className="button button-light" href="https://engineerai-roda.streamlit.app" target="_blank" rel="noreferrer">Explore the current prototype <span>↗</span></a>
          <small>For now, the engineering prototype is available separately. Website accounts and payment services are not active.</small>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">E</span><span className="brand-name">Engineer<span>AI</span><small>TECHNOLOGIES</small></span></a>
          <p>Engineering insight. Built for better work.</p>
          <nav className="footer-nav" aria-label="Footer navigation"><a href="#capabilities">Capabilities</a><a href="/student/">Students</a><a href="/business/">Business</a><a href="#about">About</a><a href="#pricing">Pricing</a><a href="/account/">Account</a></nav>
        </div>
        <div className="footer-bottom"><span>© 2026 EngineerAI Technologies (Pty) Ltd. All rights reserved.</span><span>South Africa</span></div>
      </footer>
    </main>
  );
}
