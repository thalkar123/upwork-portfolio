import { useState, useEffect } from "react";
import profile from "./assets/sanketimg.jpeg";

// ── PLACEHOLDERS — please replace with your real links ──────────────────────
const UPWORK_PROFILE_LINK =
  "https://www.upwork.com/freelancers/~017fc82d1c3757d2bb?mp_source=share";
const GITHUB_LINK = "https://github.com/thalkar123";
const LINKEDIN_LINK = "https://www.linkedin.com/in/sanket-thalkar-30b531194/";

// ── Content ──────────────────────────────────────────────────────────────────
const heroSkills = [
  "Spring Boot",
  "React",
  "Angular",
  "PostgreSQL",
  "REST APIs",
];

const trustBadges = [
  "Available for Long-term Projects",
  "24 Hour Response",
  "Clean & Scalable Code",
  "On-Time Delivery",
];

const services = [
  {
    title: "Full Stack Web Applications",
    desc: "End-to-end Java + React/Angular apps — from database design to a working, deployed product.",
    icon: "fa-solid fa-layer-group",
  },
  {
    title: "Spring Boot Backend Development",
    desc: "Secure, production-grade backends with validation, role-based access, and clean architecture.",
    icon: "fa-solid fa-server",
  },
  {
    title: "REST API Development",
    desc: "JWT-secured, well-documented APIs your frontend or mobile team can build on confidently.",
    icon: "fa-solid fa-plug",
  },
  {
    title: "ERP & Billing Systems",
    desc: "GST-compliant billing, invoicing, and inventory systems built around how your business actually works.",
    icon: "fa-solid fa-file-invoice-dollar",
  },
  {
    title: "Admin Dashboards",
    desc: "Role-based dashboards with real data tables, reporting, and controls your team will actually use.",
    icon: "fa-solid fa-gauge",
  },
  {
    title: "Maintenance & Support",
    desc: "Bug fixes, performance tuning, and steady support for applications already in production.",
    icon: "fa-solid fa-wrench",
  },
];

// TODO: replace each screenshot path below with your real project screenshot,
// e.g. import billingShot from "./assets/billing-screenshot.png" and use billingShot here.
const projects = [
  {
    title: "Multi-Shop Billing & Inventory System",
    tag: "Featured Project",
    problem:
      "Small shop owners were tracking stock and billing manually across spreadsheets, causing pricing errors and no real-time stock visibility.",
    solution:
      "Built a multi-tenant billing platform where each shop gets isolated data, GST-compliant invoices, and live stock tracking.",
    tech: ["Java", "Spring Boot", "MySQL", "Angular"],
    demo: "https://billing-system-xz7r.onrender.com/login",
    screenshot:
      "https://placehold.co/640x380/F5F6F2/2F5D9E?text=Billing+%26+Inventory",
  },
  {
    title: "Enterprise ERP System",
    tag: "Private client project",
    problem:
      "The client needed department-level access control and reliable reporting across a large Oracle-backed dataset, without exposing sensitive modules to every user.",
    solution:
      "Delivered ERP modules with fine-grained, role-based access and secure REST endpoints, cutting down manual permission handling entirely.",
    tech: ["Spring Boot", "Thymeleaf", "Oracle", "JWT"],
    demo: null,
    screenshot: "https://placehold.co/640x380/F5F6F2/1E8A5D?text=ERP+System",
  },
  {
    title: "Invoice & Quotation Management System",
    tag: "Private client project",
    problem:
      "Manual invoice and quotation creation was slow, inconsistent, and error-prone for GST calculations.",
    solution:
      "Built a full web app covering quotation-to-invoice conversion, auto GST calculation (CGST/SGST/IGST), PDF export, and a client-facing dashboard.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "React"],
    demo: null,
    screenshot:
      "https://placehold.co/640x380/F5F6F2/2F5D9E?text=Invoice+%26+Quotation",
  },
  {
    title: "Portfolio & Personal Brand Website",
    tag: "Featured Project",
    problem:
      "Needed a fast, animated site to showcase project work and skills to potential clients and recruiters.",
    solution:
      "Built a React SPA with scroll animations, analytics tracking, and a project showcase — deployed and live.",
    tech: ["React", "Vite", "Vercel"],
    demo: "https://portfolio.thesanketthalkar.in", // TODO: confirm/replace with the actual subdomain you deploy this Upwork site to
    screenshot:
      "https://placehold.co/640x380/F5F6F2/1E8A5D?text=Portfolio+Site",
  },
];

const whyChooseMe = [
  {
    icon: "fa-solid fa-clock",
    title: "Clear timelines",
    desc: "You get a realistic estimate upfront, and updates as the work progresses — no disappearing acts.",
  },
  {
    icon: "fa-solid fa-comments",
    title: "Direct communication",
    desc: "Questions get answered same-day. Scope changes get flagged early, not after the deadline.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Production-ready code",
    desc: "Security, validation, and error handling built in from the start — not bolted on at the end.",
  },
  {
    icon: "fa-solid fa-rotate",
    title: "Built to be maintained",
    desc: "Clean structure and documentation so your next developer (or you) can pick it up easily.",
  },
];

const techStack = [
  {
    label: "Backend",
    items: ["Java", "Spring Boot", "Spring Security", "Hibernate", "REST APIs"],
  },
  { label: "Frontend", items: ["React", "Angular", "PrimeNG"] },
  { label: "Database", items: ["PostgreSQL", "MySQL", "Oracle"] },
  { label: "Tools", items: ["Postman", "GitHub", "AWS"] },
];

const faqs = [
  {
    q: "How do we get started?",
    a: "Send an Upwork invite or message with a short description of what you need. I'll ask a few scoping questions and reply with a timeline and approach within a day.",
  },
  {
    q: "Do you work fixed-price or hourly?",
    a: "Both — whichever fits the project better. For well-defined scopes, fixed-price is usually simpler for both of us.",
  },
  {
    q: "Can you work with my existing codebase?",
    a: "Yes. Most of my client work has been extending or fixing existing Spring Boot / Angular / React systems, not just greenfield builds.",
  },
  {
    q: "How do revisions work?",
    a: "Reasonable revisions on agreed scope are included. Anything outside the original scope is quoted separately before I start.",
  },
  {
    q: "What's your availability?",
    a: "Currently open for new Upwork projects. I'll confirm exact bandwidth once we discuss your timeline.",
  },
];

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("r-in"),
        ),
      { threshold: 0.08 },
    );
    document.querySelectorAll("[data-r]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function ProjectCard({ p, i }) {
  const [caseOpen, setCaseOpen] = useState(false);

  return (
    <>
      <div
        className="proj-card"
        data-r
        style={{ transitionDelay: `${i * 0.05}s` }}
      >
        <div
          className="proj-shot"
          onClick={() => setCaseOpen(true)}
          title="View case study"
        >
          <img src={p.screenshot} alt={p.title} />
        </div>
        <div className="proj-body">
          <span className="proj-tag">{p.tag}</span>
          <h3>{p.title}</h3>
          <div className="proj-row">
            <span className="proj-k">Problem</span>
            <p>{p.problem}</p>
          </div>
          <div className="proj-row">
            <span className="proj-k">Solution</span>
            <p>{p.solution}</p>
          </div>
          <div className="tech-row">
            {p.tech.map((t) => (
              <span className="tech-badge" key={t}>
                {t}
              </span>
            ))}
          </div>
          <div className="proj-btns">
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                className="pbtn primary"
              >
                <i className="fa-solid fa-arrow-up-right-from-square"></i> Live
                Demo
              </a>
            )}
            <button className="pbtn ghost" onClick={() => setCaseOpen(true)}>
              <i className="fa-solid fa-file-lines"></i> Case Study
            </button>
          </div>
        </div>
      </div>

      {caseOpen && (
        <div className="case-modal-backdrop" onClick={() => setCaseOpen(false)}>
          <div className="case-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setCaseOpen(false)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <img src={p.screenshot} alt={p.title} className="case-modal-img" />
            <div className="case-modal-body">
              <span className="proj-tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <div className="proj-row">
                <span className="proj-k">Problem</span>
                <p>{p.problem}</p>
              </div>
              <div className="proj-row">
                <span className="proj-k">Solution</span>
                <p>{p.solution}</p>
              </div>
              <div className="tech-row">
                {p.tech.map((t) => (
                  <span className="tech-badge" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="pbtn primary"
                  style={{ flex: "none", display: "inline-flex", marginTop: 6 }}
                >
                  <i className="fa-solid fa-arrow-up-right-from-square"></i>{" "}
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function FaqItem({ f, open, onClick }) {
  return (
    <div className={`faq-item ${open ? "open" : ""}`} onClick={onClick}>
      <div className="faq-q">
        {f.q}
        <i className="fa-solid fa-chevron-down"></i>
      </div>
      {open && <p className="faq-a">{f.a}</p>}
    </div>
  );
}

export default function UpworkPortfolio() {
  const [openFaq, setOpenFaq] = useState(0);
  useReveal();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --paper: #F5F6F2; --paper2: #FFFFFF; --ink: #14171C; --ink-soft: #454C56; --steel: #868D93;
          --line: #DBDDD4; --line-soft: #E9EAE3;
          --blue: #2F5D9E; --blue-dim: rgba(47,93,158,0.06); --blue-mid: rgba(47,93,158,0.13); --blue-line: rgba(47,93,158,0.32);
          --green: #1E8A5D; --green-dim: rgba(30,138,93,0.07); --green-line: rgba(30,138,93,0.30);
          --display: 'Space Grotesk', system-ui, sans-serif; --body: 'IBM Plex Sans', system-ui, sans-serif; --mono: 'IBM Plex Mono', monospace;
          --radius: 10px; --radius-sm: 6px;
        }
        html { scroll-behavior: smooth; }
        body { background: var(--paper); color: var(--ink); font-family: var(--body); font-size: 15px; line-height: 1.7; }
        [data-r] { opacity: 0; transform: translateY(20px); transition: opacity .5s cubic-bezier(.16,1,.3,1), transform .5s cubic-bezier(.16,1,.3,1); }
        [data-r].r-in { opacity: 1; transform: translateY(0); }

        nav { position: sticky; top: 0; z-index: 100; background: rgba(245,246,242,0.92); backdrop-filter: blur(16px); border-bottom: 1px solid var(--line); }
        .nav-inner { max-width: 1140px; margin: auto; padding: 0 32px; height: 60px; display: flex; justify-content: space-between; align-items: center; }
        .logo { font-family: var(--display); font-size: 17px; font-weight: 700; color: var(--ink); text-decoration: none; }
        .nav-links { display: flex; gap: 2px; align-items: center; list-style: none; }
        .nav-links a { color: var(--ink-soft); text-decoration: none; font-size: 13px; font-weight: 500; padding: 6px 11px; border-radius: var(--radius-sm); font-family: var(--mono); }
        .nav-links a:hover { color: var(--ink); background: var(--line-soft); }
        .nav-cta { background: var(--ink); color: var(--paper2) !important; font-weight: 600 !important; padding: 8px 16px !important; border-radius: var(--radius-sm); font-family: var(--body) !important; }
        .nav-cta:hover { background: var(--green); }

        .container { max-width: 1140px; margin: auto; padding: 0 32px; }
        section { padding: 84px 0; }
        .sec-eyebrow { font-family: var(--mono); font-size: 11px; font-weight: 600; color: var(--blue); background: var(--blue-dim); border: 1px solid var(--blue-line); padding: 4px 10px; border-radius: var(--radius-sm); display: inline-block; margin-bottom: 14px; }
        h2.sec-title { font-family: var(--display); font-size: 32px; font-weight: 700; letter-spacing: -1px; margin-bottom: 8px; }
        .sec-sub { color: var(--ink-soft); font-size: 15px; max-width: 520px; margin-bottom: 36px; }
        .about-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
        .about-tag { font-family: var(--mono); font-size: 11.5px; font-weight: 600; color: var(--blue); background: var(--blue-dim); border: 1px solid var(--blue-line); padding: 6px 13px; border-radius: var(--radius-sm); }
        .divider { width: 40px; height: 2px; background: var(--blue); margin-bottom: 36px; }

        .hero-wrap { padding: 76px 0 60px; }
        .hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 56px; align-items: start; }
        .photo-card { background: var(--paper2); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
        .photo-frame { position: relative; aspect-ratio: 1/1; overflow: hidden; background: var(--line-soft); }
        .photo-frame img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
        .photo-status { display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; border-top: 1px solid var(--line); font-family: var(--mono); font-size: 11.5px; }
        .photo-status .avail { color: var(--green); font-weight: 600; display: flex; align-items: center; gap: 6px; }
        .photo-status .exp { color: var(--steel); }
        @media (max-width: 900px) { .hero-grid { grid-template-columns: 1fr; } }
        .hero-badge { display: inline-flex; align-items: center; gap: 8px; background: var(--green-dim); color: var(--green); border: 1px solid var(--green-line); padding: 6px 13px; border-radius: var(--radius-sm); font-size: 11.5px; font-weight: 600; font-family: var(--mono); margin-bottom: 22px; }
        .status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); }
        h1.hero-title { font-family: var(--display); font-size: 44px; font-weight: 700; line-height: 1.15; letter-spacing: -1.2px; margin-bottom: 18px; max-width: 620px; }
        h1.hero-title .accent { color: var(--blue); }
        .hero-sub { color: var(--ink-soft); font-size: 16px; max-width: 560px; margin-bottom: 26px; }
        .hero-checks { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 32px; }
        .trust-row { display: flex; flex-wrap: wrap; gap: 16px 24px; margin-top: 28px; padding-top: 24px; border-top: 1px solid var(--line); }
        .trust-item { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500; color: var(--ink-soft); }
        .trust-item i { color: var(--green); font-size: 13px; }
        .hero-check { display: flex; align-items: center; gap: 7px; background: var(--paper2); border: 1px solid var(--line); padding: 7px 14px; border-radius: var(--radius-sm); font-size: 13px; font-weight: 500; }
        .hero-check i { color: var(--green); font-size: 12px; }
        .btn-row { display: flex; gap: 12px; flex-wrap: wrap; }
        .btn-primary { display: inline-flex; align-items: center; gap: 9px; background: var(--ink); color: var(--paper2); border: none; padding: 14px 28px; border-radius: var(--radius-sm); font-size: 14.5px; font-weight: 600; text-decoration: none; transition: all .2s; }
        .btn-primary:hover { background: var(--green); transform: translateY(-2px); }
        .btn-secondary { display: inline-flex; align-items: center; gap: 9px; background: var(--paper2); color: var(--ink); border: 1px solid var(--line); padding: 14px 28px; border-radius: var(--radius-sm); font-size: 14.5px; font-weight: 500; text-decoration: none; transition: all .2s; }
        .btn-secondary:hover { border-color: var(--blue-line); color: var(--blue); transform: translateY(-2px); }

        .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .service-card { background: var(--paper2); border: 1px solid var(--line); border-radius: var(--radius); padding: 24px; transition: all .2s; }
        .service-card:hover { border-color: var(--blue-line); transform: translateY(-3px); }
        .service-icon { width: 40px; height: 40px; border-radius: var(--radius-sm); background: var(--blue-dim); color: var(--blue); display: flex; align-items: center; justify-content: center; font-size: 16px; margin-bottom: 14px; }
        .service-card h3 { font-family: var(--display); font-size: 16px; font-weight: 600; margin-bottom: 8px; }
        .service-card p { color: var(--ink-soft); font-size: 13px; line-height: 1.7; }

        .projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .proj-card { background: var(--paper2); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; display: flex; flex-direction: column; }
        .proj-shot { height: 190px; background: var(--line-soft); overflow: hidden; }
        .proj-shot img { width: 100%; height: 100%; object-fit: cover; }
        .proj-body { padding: 20px 22px 22px; flex: 1; display: flex; flex-direction: column; }
        .proj-tag { font-family: var(--mono); font-size: 9.5px; font-weight: 600; text-transform: uppercase; letter-spacing: .6px; color: var(--blue); background: var(--blue-dim); border: 1px solid var(--blue-line); padding: 3px 8px; border-radius: var(--radius-sm); align-self: flex-start; margin-bottom: 10px; }
        .proj-body h3 { font-family: var(--display); font-size: 18px; font-weight: 600; margin-bottom: 12px; }
        .proj-row { margin-bottom: 10px; }
        .proj-k { font-family: var(--mono); font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .6px; color: var(--steel); display: block; margin-bottom: 3px; }
        .proj-row p { font-size: 13px; color: var(--ink-soft); line-height: 1.65; }
        .tech-row { display: flex; flex-wrap: wrap; gap: 5px; margin: 10px 0 16px; }
        .tech-badge { font-family: var(--mono); font-size: 10px; background: var(--paper); border: 1px solid var(--line); color: var(--steel); padding: 3px 8px; border-radius: var(--radius-sm); }
        .proj-btns { display: flex; gap: 8px; margin-top: auto; }
        .pbtn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 14px; border-radius: var(--radius-sm); font-size: 12.5px; font-weight: 600; text-decoration: none; flex: 1; justify-content: center; font-family: var(--body); border: none; cursor: pointer; }
        .pbtn.primary { background: var(--ink); color: var(--paper2); }
        .pbtn.primary:hover { background: var(--blue); }
        .pbtn.ghost { background: transparent; border: 1px solid var(--line); color: var(--ink-soft); }
        .pbtn.ghost:hover { border-color: var(--blue-line); color: var(--blue); }
        .proj-shot { cursor: pointer; }

        .case-modal-backdrop { position: fixed; inset: 0; background: rgba(20,23,26,0.6); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 24px; }
        .case-modal { background: var(--paper2); border: 1px solid var(--line); border-radius: var(--radius); max-width: 640px; width: 100%; max-height: 88vh; overflow-y: auto; position: relative; box-shadow: 0 32px 90px rgba(20,23,26,0.3); }
        .case-modal-img { width: 100%; display: block; max-height: 320px; object-fit: cover; }
        .case-modal-body { padding: 22px 24px 26px; }
        .case-modal-body h3 { font-family: var(--display); font-size: 19px; font-weight: 700; margin: 10px 0 14px; }
        .modal-close { position: absolute; top: 14px; right: 14px; z-index: 10; width: 32px; height: 32px; border-radius: var(--radius-sm); background: var(--paper2); border: 1px solid var(--line); color: var(--ink-soft); cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; }
        .modal-close:hover { border-color: var(--blue-line); color: var(--blue); }

        .why-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .why-card { text-align: left; }
        .why-icon { width: 40px; height: 40px; border-radius: var(--radius-sm); background: var(--green-dim); color: var(--green); display: flex; align-items: center; justify-content: center; font-size: 16px; margin-bottom: 12px; }
        .why-card h3 { font-family: var(--display); font-size: 15px; font-weight: 600; margin-bottom: 6px; }
        .why-card p { color: var(--ink-soft); font-size: 13px; line-height: 1.65; }

        .stack-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .stack-label { font-family: var(--mono); font-size: 10.5px; font-weight: 600; letter-spacing: .8px; text-transform: uppercase; color: var(--steel); margin-bottom: 10px; display: block; }
        .stack-pill { display: inline-block; background: var(--paper2); border: 1px solid var(--line); padding: 6px 12px; border-radius: var(--radius-sm); font-size: 12.5px; margin: 0 6px 6px 0; }

        .faq-list { max-width: 720px; }
        .faq-item { background: var(--paper2); border: 1px solid var(--line); border-radius: var(--radius); padding: 18px 20px; margin-bottom: 10px; cursor: pointer; transition: border-color .2s; }
        .faq-item:hover { border-color: var(--blue-line); }
        .faq-item.open { border-color: var(--blue-line); }
        .faq-q { display: flex; justify-content: space-between; align-items: center; font-family: var(--display); font-size: 14.5px; font-weight: 600; }
        .faq-item.open .faq-q i { transform: rotate(180deg); }
        .faq-q i { font-size: 12px; color: var(--steel); transition: transform .2s; }
        .faq-a { color: var(--ink-soft); font-size: 13.5px; line-height: 1.7; margin-top: 12px; }

        .contact-box { background: var(--paper2); border: 1px solid var(--line); border-radius: var(--radius); padding: 60px 50px; text-align: center; }
        .contact-box h2 { font-family: var(--display); font-size: 30px; font-weight: 700; letter-spacing: -.9px; margin-bottom: 10px; }
        .contact-box p { color: var(--ink-soft); font-size: 15px; max-width: 460px; margin: 0 auto 28px; }
        .contact-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        .upwork-btn { background: #14A800; }
        .upwork-btn:hover { background: #108a00; }

        footer { border-top: 1px solid var(--line); padding: 32px 0; }
        .footer-inner { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
        .footer-copy { color: var(--steel); font-size: 12px; font-family: var(--mono); }
        .footer-links { display: flex; gap: 14px; }
        .footer-links a { color: var(--ink-soft); text-decoration: none; font-size: 12.5px; }
        .footer-links a:hover { color: var(--blue); }

        @media (max-width: 900px) {
          .services-grid, .projects-grid, .why-grid, .stack-grid { grid-template-columns: 1fr 1fr; }
          h1.hero-title { font-size: 32px; }
          .nav-links { display: none; }
          .container { padding: 0 20px; }
          .contact-box { padding: 40px 22px; }
        }
        @media (max-width: 560px) {
          .services-grid, .projects-grid, .why-grid, .stack-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <a href="#home" className="logo">
            Sanket Thalkar
          </a>
          <ul className="nav-links">
            {["about", "services", "projects", "why", "stack", "faq"].map(
              (s) => (
                <li key={s}>
                  <a href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
                </li>
              ),
            )}
            <li>
              <a href="#contact" className="nav-cta">
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <div id="home" className="container hero-wrap">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <span className="status-dot"></span> Available for new Upwork
              projects
            </div>
            <h1 className="hero-title">
              Full Stack <span className="accent">Java</span> Developer
            </h1>
            <p className="hero-sub">
              I build secure, scalable Java applications using Spring Boot,
              React, and PostgreSQL—helping businesses automate workflows with
              ERP systems, billing solutions, and REST APIs.
            </p>
            <div className="hero-checks">
              {heroSkills.map((s) => (
                <div className="hero-check" key={s}>
                  <i className="fa-solid fa-check"></i>
                  {s}
                </div>
              ))}
            </div>
            <div className="btn-row">
              <a
                href={UPWORK_PROFILE_LINK}
                target="_blank"
                rel="noreferrer"
                className="btn-primary upwork-btn"
              >
                <i className="fa-brands fa-upwork"></i> Hire Me on Upwork
              </a>
              <a href="#projects" className="btn-secondary">
                <i className="fa-solid fa-diagram-project"></i> View Projects
              </a>
            </div>
            <div className="trust-row">
              {trustBadges.map((t) => (
                <div className="trust-item" key={t}>
                  <i className="fa-solid fa-circle-check"></i>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="photo-card">
            <div className="photo-frame">
              <img src={profile} alt="Sanket Thalkar" />
            </div>
            <div className="photo-status">
              <span className="avail">
                <span className="status-dot"></span> Available now
              </span>
              <span className="exp">3+ yrs exp.</span>
            </div>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="container">
          <div data-r>
            <span className="sec-eyebrow">About</span>
            <h2 className="sec-title">A developer who ships, not just codes</h2>
            <div className="divider"></div>
            <p className="sec-sub" style={{ maxWidth: 680 }}>
              I'm a Full Stack Java Developer with 3+ years building production
              web applications — from enterprise ERP modules to freelance
              billing and invoicing systems. I focus on secure architecture,
              clean APIs, and delivering something your team can actually run in
              production, not just a demo.
            </p>
            <div className="about-tags">
              {[
                "ERP Systems",
                "Billing Software",
                "REST APIs",
                "Enterprise Applications",
                "Role-Based Authentication",
                "GST Applications",
              ].map((k) => (
                <span className="about-tag" key={k}>
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div className="container">
          <div data-r>
            <span className="sec-eyebrow">Services</span>
            <h2 className="sec-title">What I can build for you</h2>
            <div className="divider"></div>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <div
                className="service-card"
                key={s.title}
                data-r
                style={{ transitionDelay: `${i * 0.04}s` }}
              >
                <div className="service-icon">
                  <i className={s.icon}></i>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="container">
          <div data-r>
            <span className="sec-eyebrow">Projects</span>
            <h2 className="sec-title">Recent work</h2>
            <p className="sec-sub">
              A mix of public sample projects and client engagements.
            </p>
            <div className="divider"></div>
          </div>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <ProjectCard p={p} i={i} key={p.title} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section id="why">
        <div className="container">
          <div data-r>
            <span className="sec-eyebrow">Why Choose Me</span>
            <h2 className="sec-title">What working together looks like</h2>
            <div className="divider"></div>
          </div>
          <div className="why-grid">
            {whyChooseMe.map((w, i) => (
              <div
                className="why-card"
                key={w.title}
                data-r
                style={{ transitionDelay: `${i * 0.05}s` }}
              >
                <div className="why-icon">
                  <i className={w.icon}></i>
                </div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="stack">
        <div className="container">
          <div data-r>
            <span className="sec-eyebrow">Tech Stack</span>
            <h2 className="sec-title">Tools I work with</h2>
            <div className="divider"></div>
          </div>
          <div className="stack-grid" data-r>
            {techStack.map((g) => (
              <div key={g.label}>
                <span className="stack-label">{g.label}</span>
                <div>
                  {g.items.map((t) => (
                    <span className="stack-pill" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="container">
          <div data-r>
            <span className="sec-eyebrow">FAQ</span>
            <h2 className="sec-title">Common questions</h2>
            <div className="divider"></div>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <FaqItem
                key={f.q}
                f={f}
                open={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="container">
          <div className="contact-box" data-r>
            <h2>Ready to start your project?</h2>
            <p>
              Send me an Upwork invite or a message with what you need built —
              I'll reply with a clear plan and timeline.
            </p>
            <div className="contact-btns">
              <a
                href={UPWORK_PROFILE_LINK}
                target="_blank"
                rel="noreferrer"
                className="btn-primary upwork-btn"
              >
                <i className="fa-brands fa-upwork"></i> Hire Me on Upwork
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container footer-inner">
          <span className="footer-copy">
            © 2026 Sanket Thalkar · Java Full Stack Developer
          </span>
          <div className="footer-links">
            <a href={GITHUB_LINK} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={LINKEDIN_LINK} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
