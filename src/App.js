import React, { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

// Self-hosted fonts (no external CDN, better privacy & security)
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";

// Bundled, crisp SVG icons (no runtime network requests)
import {
  SiPython, SiPandas, SiNumpy, SiScikitlearn, SiSnowflake, SiDbt,
  SiApacheairflow, SiPostgresql, SiMysql, SiGooglebigquery, SiLooker,
  SiOpenai, SiJupyter, SiR, SiGooglecloud,
} from "react-icons/si";
import {
  FaEnvelope, FaPhone, FaLinkedin, FaArrowUp, FaDownload, FaLocationDot,
  FaBriefcase, FaCode, FaGears, FaDatabase, FaCloud,
  FaGraduationCap, FaAward, FaCircleCheck, FaSun, FaMoon, FaRobot,
  FaChartPie, FaChartColumn, FaChartSimple, FaChartLine, FaTableCells,
  FaMagnifyingGlassChart, FaFilter, FaHeartPulse,
  FaWaveSquare, FaDiagramProject, FaArrowUpRightFromSquare,
} from "react-icons/fa6";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const ROLES = [
  "Data Analyst",
  "BI & Power BI Developer",
  "SQL & Python Analyst",
  "FinTech & Healthcare Analytics",
];

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Headline metrics that tell a data analyst's story
const STATS = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 12, suffix: "", label: "Power BI Dashboards" },
  { value: 17, suffix: "%", label: "Model Precision Lift" },
  { value: 3, suffix: "", label: "Zero-Defect Audits" },
];

// Brand-colored tech icons for the marquee
const TECH = [
  { Icon: FaChartColumn, name: "Power BI", color: "#f2c811" },
  { Icon: FaChartPie, name: "Tableau", color: "#4e79a7" },
  { Icon: FaDatabase, name: "SQL", color: "#38bdf8" },
  { Icon: SiPython, name: "Python", color: "#3776ab" },
  { Icon: SiPandas, name: "Pandas", color: "var(--icon-adaptive)" },
  { Icon: SiScikitlearn, name: "Scikit-learn", color: "#f7931e" },
  { Icon: SiSnowflake, name: "Snowflake", color: "#29b5e8" },
  { Icon: SiDbt, name: "dbt", color: "#ff694b" },
  { Icon: SiApacheairflow, name: "Airflow", color: "#017cee" },
  { Icon: SiGooglebigquery, name: "BigQuery", color: "#669df6" },
  { Icon: SiOpenai, name: "GenAI Copilots", color: "var(--icon-adaptive)" },
  { Icon: FaCloud, name: "Azure / AWS", color: "#0ea5e9" },
];

const SKILLS = [
  {
    Icon: FaCode,
    title: "Languages & Query",
    items: [
      { Icon: FaDatabase, label: "SQL (Advanced)", color: "#38bdf8" },
      { Icon: FaDatabase, label: "T-SQL / PL-SQL", color: "#60a5fa" },
      { Icon: SiPython, label: "Python", color: "#3776ab" },
      { Icon: SiR, label: "R", color: "#276dc3" },
      { Icon: FaChartColumn, label: "DAX / M Query", color: "#f2c811" },
      { Icon: FaCode, label: "VBA / Bash", color: "#a78bfa" },
    ],
  },
  {
    Icon: FaChartPie,
    title: "BI & Visualization",
    items: [
      { Icon: FaChartColumn, label: "Power BI (Service, RLS)", color: "#f2c811" },
      { Icon: FaChartPie, label: "Tableau (Server)", color: "#4e79a7" },
      { Icon: SiLooker, label: "Looker", color: "#4285f4" },
      { Icon: FaChartSimple, label: "SSRS", color: "#22d3ee" },
      { Icon: FaTableCells, label: "Excel (Power Pivot)", color: "#21a366" },
    ],
  },
  {
    Icon: FaGears,
    title: "Python Stack",
    items: [
      { Icon: SiPandas, label: "Pandas", color: "var(--icon-adaptive)" },
      { Icon: SiNumpy, label: "NumPy", color: "#4d77cf" },
      { Icon: SiScikitlearn, label: "Scikit-learn", color: "#f7931e" },
      { Icon: FaChartLine, label: "Matplotlib / Seaborn", color: "#11a0d8" },
      { Icon: SiJupyter, label: "Jupyter", color: "#f37626" },
      { Icon: FaWaveSquare, label: "Statsmodels", color: "#a78bfa" },
    ],
  },
  {
    Icon: FaDatabase,
    title: "Databases & Warehouses",
    items: [
      { Icon: FaDatabase, label: "SQL Server / Oracle", color: "#38bdf8" },
      { Icon: SiPostgresql, label: "PostgreSQL", color: "#4169e1" },
      { Icon: SiMysql, label: "MySQL", color: "#4479a1" },
      { Icon: SiSnowflake, label: "Snowflake", color: "#29b5e8" },
      { Icon: SiGooglebigquery, label: "BigQuery", color: "#669df6" },
      { Icon: FaDatabase, label: "Redshift / Azure SQL", color: "#f59e0b" },
    ],
  },
  {
    Icon: FaCloud,
    title: "Cloud & Data Engineering",
    items: [
      { Icon: FaCloud, label: "AWS (S3, Redshift, Glue)", color: "#ff9900" },
      { Icon: FaCloud, label: "Azure (ADF, Synapse)", color: "#0078d4" },
      { Icon: SiGooglecloud, label: "GCP BigQuery", color: "#4285f4" },
      { Icon: SiDbt, label: "dbt", color: "#ff694b" },
      { Icon: SiApacheairflow, label: "Apache Airflow", color: "#017cee" },
      { Icon: FaDiagramProject, label: "Star / Snowflake Schema", color: "#22d3ee" },
    ],
  },
  {
    Icon: FaMagnifyingGlassChart,
    title: "Analytics, ML & GenAI",
    items: [
      { Icon: FaChartLine, label: "Forecasting / Time Series", color: "#a78bfa" },
      { Icon: FaFilter, label: "A/B Testing / Cohort", color: "#22d3ee" },
      { Icon: FaChartSimple, label: "Regression / Classification", color: "#38bdf8" },
      { Icon: SiOpenai, label: "ChatGPT / Copilot", color: "var(--icon-adaptive)" },
      { Icon: FaRobot, label: "Prompt Engineering", color: "#f59e0b" },
    ],
  },
];

const EXPERIENCE = [
  {
    company: "IBM",
    role: "Data Analyst",
    period: "Aug 2024 - Present",
    location: "FinTech & Banking",
    summary:
      "Owning analytics delivery across 12 Power BI dashboards that surface credit risk, portfolio performance, and regulatory KPIs for 5+ stakeholder groups.",
    points: [
      "Managed analytics delivery across 12 interactive Power BI dashboards consolidating SAP, core banking, and transactional sources, giving leadership real-time visibility into credit risk, portfolio health, and regulatory SLAs.",
      "Engineered automated ingestion pipelines over 2M+ row financial datasets in SQL Server and Python (Pandas), reducing manual prep time 35% and eliminating recurring reconciliation defects.",
      "Built Python classification and regression models for credit-risk scoring and loan-default prediction, lifting model precision 17% and cutting manual underwriting reviews 30%.",
      "Ran cohort and root-cause analyses on delinquency data with advanced SQL (CTEs, window functions), improving early-warning accuracy 12% and accelerating portfolio reporting 15%.",
      "Embedded ChatGPT and Copilot into EDA workflows and defined data governance/validation standards across SQL Server and SAP, accelerating ad-hoc data profiling 40%.",
    ],
    tags: ["Power BI", "SQL Server", "Python", "Credit Risk", "SAP", "GenAI"],
  },
  {
    company: "Infosys",
    role: "Data Analyst",
    period: "Jan 2021 - Jul 2023",
    location: "Healthcare",
    summary:
      "Delivered HIPAA-compliant claims analytics and star-schema data models for hospital operations and health-insurance teams.",
    points: [
      "Owned reporting across 20+ KPIs (admissions, claims processing, bed utilization) with Tableau and Power BI dashboards, reducing reporting turnaround by 30%.",
      "Authored production-grade SQL (joins, CTEs, window functions) across SQL Server and Oracle on 500K+ records for claims adjudication, readmission tracking, and HIPAA-compliant validation.",
      "Designed star-schema data models unifying patient encounter, claims, and provider-network data, improving cross-team data consistency 25%.",
      "Produced HIPAA-compliant regulatory reports aligned to ICD-10 and CPT standards, clearing 3 consecutive audit cycles with zero defects.",
      "Diagnosed root causes behind claim-denial patterns using AWS S3 data and Excel pivots, driving an 18% reduction in denial rates.",
    ],
    tags: ["Tableau", "Power BI", "SQL", "HIPAA", "Star Schema", "Healthcare"],
  },
];

const EDUCATION = [
  {
    degree: "M.S. in Information Technology",
    school: "Clark University",
    location: "GPA: 3.91 / 4.0",
    period: "",
  },
];

const CERTIFICATIONS = [
  "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)",
  "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
  "HIPAA Privacy Rule for Business Associates",
  "HIPAA Security Rule for Business Associates",
];

// NOTE: replace `code`/`demo` with real repo / dashboard URLs when ready.
const LINKEDIN = "https://www.linkedin.com/in/lakshmankolukulapalli/";

const PROJECTS = [
  {
    Icon: FaHeartPulse,
    title: "Healthcare Claims Denial Analytics Dashboard",
    description:
      "Analyzed 300K+ claim records in SQL and Python to map denial patterns by payer, diagnosis code, and provider, isolating the top 5 drivers behind 62% of revenue leakage. Shipped a Power BI dashboard with drill-through filters and DAX measures tracking denial, appeal, and recovery KPIs, contributing to a 22% drop in denial rates within two quarters.",
    tags: ["SQL", "Python", "Power BI", "DAX", "ICD-10", "300K+ records"],
    accent: "linear-gradient(135deg, #7c3aed, #6366f1, #22d3ee)",
    code: LINKEDIN,
    demo: "",
  },
  {
    Icon: FaChartLine,
    title: "Retail Customer Churn Prediction & Revenue Analytics",
    description:
      "Built an end-to-end churn pipeline on 200K+ CRM records: EDA, feature engineering, and Logistic Regression plus Random Forest models reaching 85% accuracy and projecting a 15% churn reduction. Translated model outputs into Tableau dashboards for real-time churn monitoring and cohort retention, lifting customer engagement 18% on targeted segments.",
    tags: ["Python", "Scikit-learn", "SQL", "Tableau", "85% accuracy", "200K+ records"],
    accent: "linear-gradient(135deg, #6366f1, #0ea5e9, #22d3ee)",
    code: LINKEDIN,
    demo: "",
  },
];

const CONTACTS = [
  { Icon: FaEnvelope, label: "Email", value: "lakshmankolukulapalli@gmail.com", href: "mailto:lakshmankolukulapalli@gmail.com", color: "#ea4335" },
  { Icon: FaPhone, label: "Phone", value: "+1 (508) 615-5070", href: "tel:+15086155070", color: "#22c55e" },
  { Icon: FaLinkedin, label: "LinkedIn", value: "/in/lakshmankolukulapalli", href: "https://www.linkedin.com/in/lakshmankolukulapalli/", color: "#0a66c2" },
  { Icon: FaLocationDot, label: "Location", value: "MA, USA", href: "https://maps.google.com/?q=Massachusetts,USA", color: "#38bdf8" },
];

/* ------------------------------------------------------------------ */
/*  HOOKS & HELPERS                                                    */
/* ------------------------------------------------------------------ */

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useSpotlight() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e) => {
      const card = e.target.closest(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove);
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
}

function useTypewriter(words, typeSpeed = 90, deleteSpeed = 45, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;
    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText(
          deleting
            ? current.substring(0, text.length - 1)
            : current.substring(0, text.length + 1)
        );
      }, deleting ? deleteSpeed : typeSpeed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

function CountUp({ end, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setCount(end);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const startTime = performance.now();
            const tick = (now) => {
              const progress = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setCount(Math.round(eased * end));
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  const role = useTypewriter(ROLES);
  useScrollReveal();
  useSpotlight();

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setIsDarkTheme((v) => !v);

  useEffect(() => {
    document.body.className = isDarkTheme ? "dark-theme" : "light-theme";
  }, [isDarkTheme]);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    setShowScrollTop(scrollTop > 400);
    let current = "home";
    for (const link of NAV_LINKS) {
      const section = document.getElementById(link.id);
      if (section && section.getBoundingClientRect().top <= 130) {
        current = link.id;
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = `${process.env.PUBLIC_URL}/Lakshman_Kolukulapalli_Resume.pdf`;
    link.download = "Lakshman_Kolukulapalli_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="bg-layer" aria-hidden="true">
        <div className="bg-aurora" />
        <div className="bg-grid" />
        <div className="bg-noise" />
      </div>

      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="nav-logo" onClick={closeMenu}>
            <span className="logo-mark">LK</span>
            <span className="logo-text">Lakshmankumar</span>
          </a>

          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={activeSection === link.id ? "active" : ""}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">
              {isDarkTheme ? <FaSun /> : <FaMoon />}
            </button>
            <button
              className={`menu-icon ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <main id="main-content">
        {/* HERO */}
        <header id="home" className="hero">
          <div className="hero-inner container">
            <div className="hero-text">
              <span className="availability-pill">
                <span className="status-dot" /> Data Analyst · Open to opportunities
              </span>
              <p className="hero-greeting">
                <span className="wave">👋</span> Hello, I'm
              </p>
              <h1 className="hero-name">Lakshmankumar Kolukulapalli</h1>
              <h2 className="hero-role">
                <span className="role-text">{role}</span>
                <span className="cursor-blink">|</span>
              </h2>
              <p className="hero-tagline">
                I turn complex <strong>FinTech, banking, and healthcare</strong> datasets into
                decision-ready insights, building <strong>Power BI dashboards</strong>, SQL &amp;
                Python <strong>predictive models</strong>, and GenAI-accelerated analytics that
                move revenue and risk metrics.
              </p>

              <div className="hero-cta">
                <a href="#projects" className="btn btn-primary">View My Work</a>
                <button className="btn btn-ghost" onClick={downloadResume}>
                  <FaDownload /> Download Resume
                </button>
              </div>

              <div className="hero-socials">
                {CONTACTS.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    title={label}
                    aria-label={label}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-visual">
              <div className="profile-ring">
                <div className="profile-glow" />
                <img
  src={process.env.PUBLIC_URL + "/assets/profile.png"}
  alt="Lakshman Kumar Kolukulapalli"
  className="profile-img"
/>
              </div>
              <span className="badge badge-1"><FaChartColumn style={{ color: "#f2c811" }} /> Power BI</span>
              <span className="badge badge-2"><FaDatabase style={{ color: "#38bdf8" }} /> SQL</span>
              <span className="badge badge-3"><SiPython style={{ color: "#3776ab" }} /> Python</span>
            </div>
          </div>

          <a href="#about" className="scroll-hint" aria-label="Scroll down">
            <span className="mouse"><span className="wheel" /></span>
          </a>
        </header>

        {/* ABOUT */}
        <section id="about" className="section about container">
          <div className="section-head reveal">
            <span className="section-kicker">01 · Introduction</span>
            <h2 className="section-title">About Me</h2>
          </div>
          <div className="about-body reveal">
            <p>
              I'm a <strong>Data Analyst</strong> with 4+ years of experience converting complex
              FinTech, banking, and healthcare datasets into decision-ready insights for global
              enterprises and regulated environments. At <strong>IBM</strong>, I manage 12 Power BI
              dashboards surfacing credit risk, portfolio performance, and regulatory KPIs for 5+
              stakeholder groups, and build Python predictive models that lifted precision 17% and
              cut manual underwriting reviews 30%.
            </p>
            <p>
              Previously at <strong>Infosys</strong>, I delivered HIPAA-compliant claims analytics
              and star-schema data models, passing 3 consecutive audits with zero defects and
              trimming reporting cycles by 40%. I work fluently across{" "}
              <strong>SQL, Python, Power BI, Tableau, Snowflake, and dbt</strong>, and use GenAI
              copilots to accelerate EDA, automate reporting, and ship insights fast.
            </p>
          </div>

          <div className="stats-grid reveal">
            {STATS.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-value">
                  <CountUp end={s.value} suffix={s.suffix} />
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="tech-marquee reveal" aria-hidden="true">
            <div className="tech-track">
              {[...TECH, ...TECH].map(({ Icon, name, color }, i) => (
                <span className="tech-chip" key={i}>
                  <Icon style={{ color }} />
                  <span>{name}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section skills container">
          <div className="section-head reveal">
            <span className="section-kicker">02 · Toolbox</span>
            <h2 className="section-title">Technical Skills</h2>
          </div>
          <div className="skills-grid">
            {SKILLS.map((group, i) => {
              const Head = group.Icon;
              return (
                <div className="skill-card spotlight reveal" key={group.title} style={{ transitionDelay: `${i * 70}ms` }}>
                  <div className="skill-card-head">
                    <span className="skill-icon"><Head /></span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-tags">
                    {group.items.map(({ Icon, label, color }) => (
                      <span className="skill-tag" key={label}>
                        <Icon style={{ color }} /> {label}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section experience container">
          <div className="section-head reveal">
            <span className="section-kicker">03 · Career</span>
            <h2 className="section-title">Experience</h2>
          </div>
          <div className="timeline">
            {EXPERIENCE.map((job) => (
              <div className="timeline-item reveal" key={job.company}>
                <div className="timeline-dot"><FaBriefcase /></div>
                <div className="timeline-card spotlight">
                  <div className="timeline-top">
                    <h3>{job.role}</h3>
                    <span className="timeline-period">{job.period}</span>
                  </div>
                  <div className="timeline-meta">
                    <span className="timeline-company">{job.company}</span>
                    <span className="timeline-location"><FaLocationDot /> {job.location}</span>
                  </div>
                  <p className="timeline-summary">{job.summary}</p>
                  <ul>
                    {job.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  <div className="timeline-tags">
                    {job.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section projects container">
          <div className="section-head reveal">
            <span className="section-kicker">04 · Selected Work</span>
            <h2 className="section-title">Projects</h2>
          </div>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => {
              const PIcon = p.Icon;
              return (
                <article className="project-card spotlight reveal" key={p.title} style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="project-banner" style={{ background: p.accent }}>
                    <span className="project-icon"><PIcon /></span>
                  </div>
                  <div className="project-body">
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="project-tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    {(p.code || p.demo) && (
                      <div className="project-links">
                        {p.code && (
                          <a href={p.code} target="_blank" rel="noopener noreferrer" className="project-link">
                            <FaLinkedin /> Details
                          </a>
                        )}
                        {p.demo && (
                          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="project-link primary">
                            <FaArrowUpRightFromSquare /> Live Demo
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section id="education" className="section education container">
          <div className="section-head reveal">
            <span className="section-kicker">05 · Background</span>
            <h2 className="section-title">Education & Certifications</h2>
          </div>
          <div className="edu-grid">
            <div className="edu-col reveal">
              <h3 className="edu-col-title"><FaGraduationCap /> Education</h3>
              {EDUCATION.map((e) => (
                <div className="edu-card" key={e.degree}>
                  <h4>{e.degree}</h4>
                  <p className="edu-school">{e.school}</p>
                  <p className="edu-loc"><FaLocationDot /> {e.location}</p>
                </div>
              ))}
            </div>
            <div className="edu-col reveal">
              <h3 className="edu-col-title"><FaAward /> Certifications</h3>
              <div className="edu-card">
                <ul className="cert-list">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c}><FaCircleCheck /> {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact container">
          <div className="section-head reveal">
            <span className="section-kicker">06 · Get In Touch</span>
            <h2 className="section-title">Let's Work With Data</h2>
            <p className="section-sub">
              Open to <strong>Data Analyst &amp; BI Developer</strong> roles. Let's turn your data
              into decisions.
            </p>
          </div>
          <div className="contact-grid">
            {CONTACTS.map(({ Icon, label, value, href, color }, i) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="contact-card reveal"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="contact-icon" style={{ color }}><Icon /></span>
                <span className="contact-meta">
                  <span className="contact-label">{label}</span>
                  <span className="contact-value">{value}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="contact-cta reveal">
            <a href="mailto:lakshmankolukulapalli@gmail.com" className="btn btn-primary">
              <FaEnvelope /> Say Hello
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer-name">Lakshmankumar Kolukulapalli</p>
        <p className="footer-note">
          Data Analyst · BI &amp; Analytics · &copy; {new Date().getFullYear()} · All rights reserved.
        </p>
      </footer>

      {showScrollTop && (
        <button className="scroll-to-top" onClick={scrollToTop} aria-label="Back to top">
          <FaArrowUp />
        </button>
      )}
      <a href="mailto:lakshmankolukulapalli@gmail.com" className="contact-float" aria-label="Email me">
        <FaEnvelope /><span>Email Me</span>
      </a>
    </div>
  );
}
