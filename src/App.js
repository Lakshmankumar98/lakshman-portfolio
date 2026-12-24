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
  SiPython, SiSnowflake, SiDbt, SiApacheairflow, SiPostgresql, SiDatabricks,
  SiApachespark, SiApachekafka, SiTerraform, SiDelta, SiTeradata,
  SiInformatica, SiLangchain, SiStreamlit, SiClaude,
} from "react-icons/si";
import {
  FaEnvelope, FaPhone, FaLinkedin, FaArrowUp, FaDownload, FaLocationDot,
  FaBriefcase, FaGears, FaDatabase, FaCloud, FaAws, FaBolt, FaLayerGroup,
  FaGraduationCap, FaAward, FaCircleCheck, FaSun, FaMoon, FaRobot,
  FaChartColumn, FaDiagramProject, FaArrowUpRightFromSquare, FaGithub,
  FaShieldHalved, FaLock, FaCodeBranch, FaBookOpen, FaBuilding,
} from "react-icons/fa6";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const ROLES = [
  "Data Engineer",
  "Snowflake & dbt",
  "Databricks & PySpark",
  "Kafka & Spark Streaming",
];

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Headline metrics. Each one names the job it came from.
const STATS = [
  { value: 2, suffix: "B+", label: "Transaction events a month", source: "Infosys" },
  { value: 99.9, decimals: 1, suffix: "%", label: "Pipeline availability", source: "Infosys" },
  { value: 70, suffix: "+", label: "Datasets unified in Snowflake", source: "IBM" },
  { value: 10, suffix: "x", label: "Faster data issue investigation", source: "IBM" },
];

// Brand-colored tech icons for the marquee
const TECH = [
  { Icon: SiSnowflake, name: "Snowflake", color: "#29b5e8" },
  { Icon: SiDatabricks, name: "Databricks", color: "#ff3621" },
  { Icon: SiDbt, name: "dbt", color: "#ff694b" },
  { Icon: SiApachespark, name: "PySpark", color: "#e25a1c" },
  { Icon: SiApachekafka, name: "Kafka", color: "var(--icon-adaptive)" },
  { Icon: SiApacheairflow, name: "Airflow", color: "#017cee" },
  { Icon: SiPython, name: "Python", color: "#3776ab" },
  { Icon: FaDatabase, name: "SQL", color: "#38bdf8" },
  { Icon: FaAws, name: "AWS", color: "#ff9900" },
  { Icon: FaCloud, name: "Azure", color: "#0078d4" },
  { Icon: SiTerraform, name: "Terraform", color: "#844fba" },
  { Icon: SiPostgresql, name: "PostgreSQL", color: "#4169e1" },
];

const SKILLS = [
  {
    Icon: FaDatabase,
    title: "Warehouse & Lakehouse",
    items: [
      { Icon: SiSnowflake, label: "Snowflake", color: "#29b5e8" },
      { Icon: SiDatabricks, label: "Azure Databricks", color: "#ff3621" },
      { Icon: SiDelta, label: "Delta Lake", color: "#22d3ee" },
      { Icon: SiPostgresql, label: "PostgreSQL", color: "#4169e1" },
      { Icon: FaDatabase, label: "SQL Server", color: "#38bdf8" },
      { Icon: SiTeradata, label: "Teradata", color: "#f37440" },
    ],
  },
  {
    Icon: FaBolt,
    title: "Languages & Streaming",
    items: [
      { Icon: SiPython, label: "Python", color: "#3776ab" },
      { Icon: FaDatabase, label: "SQL / T-SQL", color: "#38bdf8" },
      { Icon: SiApachespark, label: "PySpark", color: "#e25a1c" },
      { Icon: SiApachespark, label: "Spark Structured Streaming", color: "#e25a1c" },
      { Icon: SiApachekafka, label: "Apache Kafka", color: "var(--icon-adaptive)" },
    ],
  },
  {
    Icon: FaGears,
    title: "ETL & Orchestration",
    items: [
      { Icon: SiDbt, label: "dbt", color: "#ff694b" },
      { Icon: SiApacheairflow, label: "Apache Airflow", color: "#017cee" },
      { Icon: FaCloud, label: "Azure Data Factory", color: "#0078d4" },
      { Icon: SiInformatica, label: "Informatica PowerCenter", color: "#ff4d00" },
      { Icon: FaGears, label: "IBM DataStage", color: "#60a5fa" },
      { Icon: FaGears, label: "SSIS", color: "#a78bfa" },
    ],
  },
  {
    Icon: FaCloud,
    title: "Cloud & DevOps",
    items: [
      { Icon: FaAws, label: "AWS (S3, Lambda)", color: "#ff9900" },
      { Icon: FaCloud, label: "Microsoft Azure", color: "#0078d4" },
      { Icon: FaLayerGroup, label: "Microsoft Fabric", color: "#22c55e" },
      { Icon: SiTerraform, label: "Terraform", color: "#844fba" },
      { Icon: FaCodeBranch, label: "Git, CI/CD, Azure DevOps", color: "#f59e0b" },
      { Icon: FaChartColumn, label: "Tableau / Power BI", color: "#f2c811" },
    ],
  },
  {
    Icon: FaShieldHalved,
    title: "Modeling & Governance",
    items: [
      { Icon: FaDiagramProject, label: "Star Schema, SCD Type 2", color: "#22d3ee" },
      { Icon: FaLayerGroup, label: "Medallion Architecture", color: "#f59e0b" },
      { Icon: FaDatabase, label: "CDC", color: "#38bdf8" },
      { Icon: FaShieldHalved, label: "Unity Catalog, RBAC", color: "#a78bfa" },
      { Icon: FaDiagramProject, label: "Microsoft Purview lineage", color: "#0ea5e9" },
      { Icon: FaLock, label: "HIPAA, PHI protection", color: "#22c55e" },
    ],
  },
  {
    Icon: FaRobot,
    title: "AI & LLM Tools",
    items: [
      { Icon: SiSnowflake, label: "Snowflake Cortex AI", color: "#29b5e8" },
      { Icon: FaBookOpen, label: "RAG", color: "#22d3ee" },
      { Icon: SiLangchain, label: "LangChain", color: "var(--icon-adaptive)" },
      { Icon: SiPostgresql, label: "pgvector", color: "#4169e1" },
      { Icon: SiStreamlit, label: "Streamlit", color: "#ff4b4b" },
      { Icon: SiClaude, label: "Claude Code", color: "#d97757" },
    ],
  },
];

// `flow` is the shape of the pipeline; `groups` splits the work by client.
const EXPERIENCE = [
  {
    company: "IBM",
    role: "Data Engineer",
    period: "Aug 2024 - Present",
    domain: "Banking",
    summary:
      "Building governed Snowflake data products for a regulated bank, used by 40+ analysts.",
    flow: ["11 banking source systems", "AWS S3 + Lambda", "Snowflake + dbt", "Tableau"],
    groups: [
      {
        points: [
          ["70+ datasets from 11 banking source systems", " consolidated into governed Snowflake gold-layer data products modeled in dbt, giving 40+ analysts self-service access."],
          ["30% shorter nightly batch runtime", " after migrating trade, position, and reference data loads from IBM DataStage and Informatica PowerCenter to Snowflake ELT, with Lambda-triggered ingestion from S3."],
          ["10x faster issue investigation and 80% less manual triage", " from a Python observability workflow that uses Snowflake Cortex AI to diagnose failed quality checks."],
          ["About two hours saved per reporting cycle", " by automating metric validation, so variances are flagged before client and regulatory reports go out."],
          ["50+ business metrics standardized", " with star-schema models, SCD Type 2 history, and dbt data tests, powering Tableau dashboards for risk and operations leaders."],
          ["Audit-ready releases", " through Git-based CI/CD, peer code reviews, and lineage documentation, plus leading root-cause analysis with business stakeholders."],
        ],
      },
    ],
    tags: ["Snowflake", "dbt", "Python", "Cortex AI", "AWS", "DataStage", "Informatica", "Tableau"],
  },
  {
    company: "Infosys",
    role: "Data Engineer",
    period: "Jan 2021 - Jul 2023",
    domain: "Financial services and healthcare clients",
    summary:
      "Built real-time payment pipelines and a healthcare lakehouse on Azure Databricks.",
    groups: [
      {
        title: "Financial services client",
        flow: ["Kafka", "Spark Structured Streaming", "PostgreSQL", "Fraud team"],
        points: [
          ["2B+ transaction events a month at 99.9% availability", " with Kafka and Spark Structured Streaming pipelines using checkpointing and schema evolution."],
          ["Batch processing time cut in half", " by refactoring 60+ reusable PySpark transformations with incremental logic, partition tuning, and automated quality tests, orchestrated in Airflow."],
          ["Real-time fraud screening features", " delivered by streaming authorization events into low-latency PostgreSQL tables used by the fraud team."],
          ["Legacy SSIS packages retired", " and rebuilt as PySpark jobs on Azure Databricks with Bronze, Silver, and Gold Delta layers and CDC-based incremental loads."],
        ],
      },
      {
        title: "Healthcare client",
        flow: ["Facets + Teradata", "Azure Databricks", "Delta Lake", "Tableau + Power BI"],
        points: [
          ["35% fewer claims reconciliation breaks", " from incremental PySpark, T-SQL, and SSIS pipelines with source-to-target mappings and automated validation."],
          ["Medicare and Medicaid reporting unified", " by migrating Facets and Teradata workloads into a PySpark and Delta Lake lakehouse."],
          ["EDI X12 837, 835, and 834, HL7, and FHIR data", " parsed into conformed Delta tables for claims processing and benefit configuration."],
          ["HEDIS and Medicare Star Ratings marts", " modeled from claims, member, and provider data with data quality rules."],
          ["PHI protected under HIPAA", " with Purview lineage, Unity Catalog role-based access, Key Vault secrets, and audit logging."],
          ["ETL releases moved from weekly to on-demand", " with Terraform, Azure DevOps, and Azure Data Factory."],
        ],
      },
    ],
    tags: ["Databricks", "PySpark", "Kafka", "Delta Lake", "Airflow", "Azure", "Terraform", "HIPAA"],
  },
];

const EDUCATION = [
  {
    degree: "M.S. in Information Technology",
    school: "Clark University",
    location: "Worcester, MA",
    gpa: "GPA 3.91 / 4.0",
  },
];

const CERTIFICATIONS = [
  "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
  "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)",
];

// Course completions, listed apart from exam-based certifications
const TRAINING = [
  "HIPAA Privacy Rule for Business Associates (Skillsets Online, Jun 2026)",
  "HIPAA Security Rule for Business Associates (Skillsets Online, Jun 2026)",
];

const EMAIL = "lakshmande1190@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/lakshmande";

// Add `code` (GitHub URL) or `demo` (live URL) to a project to show its button.
const PROJECTS = [
  {
    title: "Real-Time Payments Lakehouse",
    problem: "Catch suspicious payments within seconds, not in the next day's batch.",
    flow: ["Kafka", "Spark Streaming", "Bronze", "Silver", "Gold"],
    points: [
      "Processes a simulated stream of 1M+ payment events per hour into Delta tables on AWS S3.",
      "Flags suspicious transactions within seconds using windowed velocity and amount-outlier rules.",
      "Airflow handles backfills and daily data quality checks.",
    ],
    tags: ["Kafka", "Spark Structured Streaming", "Delta Lake", "Airflow", "AWS S3"],
    code: "",
    demo: "",
  },
  {
    title: "Data Catalog RAG Assistant",
    problem: "Let analysts find the right table or metric by asking in plain English.",
    flow: ["dbt docs", "LangChain", "pgvector", "LLM", "Streamlit"],
    points: [
      "Indexes dbt docs and column metadata in pgvector and answers through an LLM in Streamlit.",
      "Reached 85% top-3 retrieval accuracy on a 100-question test set.",
      "Got there by tuning chunk size and combining keyword and vector search.",
    ],
    tags: ["Python", "LangChain", "pgvector", "PostgreSQL", "Streamlit"],
    code: "",
    demo: "",
  },
];

const CONTACTS = [
  { Icon: FaEnvelope, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, color: "#ea4335" },
  { Icon: FaPhone, label: "Phone", value: "+1 (508) 614-9844", href: "tel:+15086149844", color: "#22c55e" },
  { Icon: FaLinkedin, label: "LinkedIn", value: "/in/lakshmande", href: LINKEDIN, color: "#0a66c2" },
  { Icon: FaLocationDot, label: "Location", value: "MA, USA", href: "https://maps.google.com/?q=Massachusetts,USA", color: "#38bdf8" },
];

// Source-to-output diagram of a pipeline
function Flow({ steps }) {
  return (
    <ol className="flow" aria-label="Pipeline steps">
      {steps.map((s) => (
        <li key={s} className={`flow-step flow-${s.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{s}</li>
      ))}
    </ol>
  );
}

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

function CountUp({ end, suffix = "", decimals = 0, duration = 1800 }) {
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
              setCount(eased * end);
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
      {count.toFixed(decimals)}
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
            <span className="logo-text">Lakshman Kumar</span>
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
                <span className="status-dot" /> Data Engineer · Open to opportunities
              </span>
              <p className="hero-greeting">
                <span className="wave">👋</span> Hello, I'm
              </p>
              <h1 className="hero-name">Lakshman Kumar Kolukulapalli</h1>
              <h2 className="hero-role">
                <span className="role-text">{role}</span>
                <span className="cursor-blink">|</span>
              </h2>
              <p className="hero-tagline">
                I build the <strong>cloud data platforms</strong> and{" "}
                <strong>real-time pipelines</strong> that banks and healthcare organizations
                rely on. 5 years across Snowflake, Databricks, dbt, PySpark, and Kafka,
                now at <strong>IBM</strong>.
              </p>

              <div className="hero-cta">
                <a href="#experience" className="btn btn-primary">See My Experience</a>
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
              <span className="badge badge-1"><SiSnowflake style={{ color: "#29b5e8" }} /> Snowflake</span>
              <span className="badge badge-2"><SiDatabricks style={{ color: "#ff3621" }} /> Databricks</span>
              <span className="badge badge-3"><SiApachekafka style={{ color: "var(--icon-adaptive)" }} /> Kafka</span>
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
              I'm a <strong>Data Engineer</strong> with 5 years of experience in banking, payments,
              and healthcare. At <strong>IBM</strong>, I turn data from 11 banking source systems
              into governed Snowflake and dbt data products, and I built a Cortex AI workflow that
              diagnoses failed data quality checks.
            </p>
            <p>
              Before that, at <strong>Infosys</strong>, I built Kafka and Spark streaming pipelines
              for payment transactions and an Azure Databricks lakehouse for Medicare and Medicaid
              reporting. I care about data that is <strong>on time, tested, and traceable</strong>.
            </p>
          </div>

          <div className="stats-grid reveal">
            {STATS.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-value">
                  <CountUp end={s.value} suffix={s.suffix} decimals={s.decimals} />
                </div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-source">at {s.source}</div>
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

        {/* EXPERIENCE */}
        <section id="experience" className="section experience container">
          <div className="section-head reveal">
            <span className="section-kicker">02 · Career</span>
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
                    <span className="timeline-location"><FaBuilding /> {job.domain}</span>
                  </div>
                  <p className="timeline-summary">{job.summary}</p>
                  {job.flow && <Flow steps={job.flow} />}
                  {job.groups.map((g, i) => (
                    <div className="job-group" key={g.title || i}>
                      {g.title && <h4>{g.title}</h4>}
                      {g.flow && <Flow steps={g.flow} />}
                      <ul>
                        {g.points.map(([lead, rest]) => (
                          <li key={lead}><strong>{lead}</strong>{rest}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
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
            <span className="section-kicker">03 · Selected Work</span>
            <h2 className="section-title">Projects</h2>
          </div>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => {
              return (
                <article className="project-card spotlight reveal" key={p.title} style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="project-banner">
                    <Flow steps={p.flow} />
                  </div>
                  <div className="project-body">
                    <span className="project-kind">Personal project</span>
                    <h3>{p.title}</h3>
                    <p>{p.problem}</p>
                    <ul className="project-points">
                      {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                    <div className="project-tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    {(p.code || p.demo) && (
                      <div className="project-links">
                        {p.code && (
                          <a href={p.code} target="_blank" rel="noopener noreferrer" className="project-link">
                            <FaGithub /> Code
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

        {/* SKILLS */}
        <section id="skills" className="section skills container">
          <div className="section-head reveal">
            <span className="section-kicker">04 · Toolbox</span>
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
                  <p className="edu-loc"><FaAward /> {e.gpa}</p>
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
                <h4 className="training-title">Training</h4>
                <ul className="cert-list">
                  {TRAINING.map((c) => (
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
            <h2 className="section-title">Let's Talk</h2>
            <p className="section-sub">
              Open to <strong>Data Engineer, Analytics Engineer, and Data Platform</strong> roles.
              Email is the fastest way to reach me.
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
            <a href={`mailto:${EMAIL}`} className="btn btn-primary">
              <FaEnvelope /> Say Hello
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer-name">Lakshman Kumar Kolukulapalli</p>
        <p className="footer-note">
          Data Engineer · &copy; {new Date().getFullYear()} · All rights reserved.
        </p>
      </footer>

      {showScrollTop && (
        <button className="scroll-to-top" onClick={scrollToTop} aria-label="Back to top">
          <FaArrowUp />
        </button>
      )}
      <a href={`mailto:${EMAIL}`} className="contact-float" aria-label="Email me">
        <FaEnvelope /><span>Email Me</span>
      </a>
    </div>
  );
}
