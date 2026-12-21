import { useEffect, useRef, useState } from "react";
import { aboutCopy } from "./content/about";
import { engagements, engagementScope } from "./content/engagements";
import { CeloOverview } from "./CeloOverview";
import { SecurityOverview } from "./SecurityOverview";
import { SecurityProfiles } from "./SecurityProfiles";
import { BifrostSpotlight } from "./BifrostSpotlight";
import { MikaOverview } from "./MikaOverview";
import { PediOverview } from "./PediOverview";
import { InaricomOverview } from "./InaricomOverview";
import { PersistentMemoryResults } from "./PersistentMemoryResults";
import { ContactForm } from "./ContactForm";
import { PlatformLogo } from "./PlatformLogo";
import { IpiArticle } from "./IpiArticle";
import { ipiArticle } from "./content/ipi-article";
import {
  filterLabels,
  localized,
  practiceLabels,
  practicePages,
  professionalProfiles,
  publicLinkUrl,
  projectById,
  projects,
  sectionLabels,
  sectionOrder,
  statusLabels,
  ui,
  type Locale,
  type Practice,
  type Project,
  type ProjectFilter,
  type SectionKey,
} from "./content/site";
import {
  aboutPath,
  contactPath,
  homePath,
  practicePath,
  projectPath,
  routeFor,
  workPath,
  writingPath,
  type RouteEntry,
} from "./routes";
import "./App.css";

export interface AppProps {
  pathname?: string;
}

const selectedProjectIds = [
  "celo-credentials",
  "security-reviews",
  "agent-resilience",
  "inaricom",
];

const projectFilters: ProjectFilter[] = [
  "all",
  "software",
  "ai",
  "security",
  "web",
  "blockchain",
];

const evidenceItems = {
  en: [
    {
      title: "StVault v1.1.0",
      text: "Review report, fixes, and Foundry tests.",
      url: "https://github.com/Musyg/stvault-audit",
    },
    {
      title: "Agent Resilience v0.1.0",
      text: "Circuit breaker, Redis-backed dead-letter queue, offline MQTT buffer, packaging, tests, and CI.",
      url: "https://github.com/Musyg/agent-resilience/releases/tag/v0.1.0",
    },
    {
      title: "Celo Credentials",
      text: "Issuance, public verification and revocation of education credentials on Celo Sepolia, with a source-verified contract.",
      url: "https://github.com/Musyg/celo-credentials-dapp",
    },
  ],
  fr: [
    {
      title: "StVault v1.1.0",
      text: "Rapport de revue, corrections et tests Foundry.",
      url: "https://github.com/Musyg/stvault-audit",
    },
    {
      title: "Agent Resilience v0.1.0",
      text: "Circuit breaker, file de messages en échec adossée à Redis, tampon MQTT hors ligne, packaging, tests et CI.",
      url: "https://github.com/Musyg/agent-resilience/releases/tag/v0.1.0",
    },
    {
      title: "Celo Credentials",
      text: "Émission, vérification publique et révocation d’attestations sur Celo Sepolia, avec un contrat au code source vérifié.",
      url: "https://github.com/Musyg/celo-credentials-dapp",
    },
  ],
};

function Header({ route }: { route: RouteEntry }) {
  const locale = route.locale;
  const content = ui[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const current = (kind: RouteEntry["kind"]) =>
    route.kind === kind || (kind === "work" && route.kind === "project")
      ? "page"
      : undefined;

  const expertiseMenu = (mobile = false) => (
    <details
      className={
        mobile ? "expertise-menu expertise-menu-mobile" : "expertise-menu"
      }
    >
      <summary>{content.nav.expertise}</summary>
      <div className="expertise-options">
        {(["software", "ai", "security"] as Practice[]).map((practice) => (
          <a
            href={practicePath(practice, locale)}
            key={practice}
            aria-current={route.practice === practice ? "page" : undefined}
          >
            {localized(practiceLabels[practice], locale)}
          </a>
        ))}
      </div>
    </details>
  );

  const navigation = (mobile = false) => (
    <>
      <a href={workPath(locale)} aria-current={current("work")}>
        {content.nav.work}
      </a>
      {expertiseMenu(mobile)}
      <a href={writingPath(locale)} aria-current={current("writing")}>
        {content.nav.writing}
      </a>
      <a href={aboutPath(locale)} aria-current={current("about")}>
        {content.nav.about}
      </a>
      <a href={contactPath(locale)} aria-current={current("contact")}>
        {content.nav.contact}
      </a>
    </>
  );

  return (
    <header className="site-header">
      <a
        className="wordmark"
        href={homePath(locale)}
        aria-label={
          locale === "fr" ? "Gilles Musy, accueil" : "Gilles Musy, home"
        }
      >
        <img
          className="header-mark"
          src="/header-mark.svg"
          alt=""
          width="28"
          height="28"
          aria-hidden="true"
        />
        <span>Gilles Musy</span>
      </a>
      <nav className="desktop-nav" aria-label={content.navLabel}>
        {navigation()}
      </nav>
      <div className="header-actions">
        <a
          className="language-link"
          href={route.counterpart}
          hrefLang={locale === "en" ? "fr" : "en"}
          lang={locale === "en" ? "fr" : "en"}
          title={content.languageLabel}
        >
          {content.language}
        </a>
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? content.closeMenu : content.menu}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label={content.navLabel}
        hidden={!menuOpen}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) {
            setMenuOpen(false);
          }
        }}
      >
        {navigation(true)}
      </nav>
    </header>
  );
}

function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="site-footer">
      <div>
        <a className="footer-wordmark" href={homePath(locale)}>
          Gilles Musy
        </a>
        <p>{ui[locale].roleLine}</p>
      </div>
      <nav
        aria-label={
          locale === "fr" ? "Profils professionnels" : "Professional profiles"
        }
      >
        {professionalProfiles.map((profile) => (
          <a className="platform-link" href={profile.url} key={profile.name}>
            <PlatformLogo platform={profile.platform} />
            <span>{profile.name}</span>
          </a>
        ))}
      </nav>
    </footer>
  );
}

function StatusPill({ project, locale }: { project: Project; locale: Locale }) {
  if (!project.status) return null;
  return (
    <span className="status-pill">
      {localized(statusLabels[project.status], locale)}
    </span>
  );
}

function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const content = ui[locale];

  return (
    <article className="project-card">
      {project.brandImage && (
        <img
          className="project-brand-image"
          src={project.brandImage}
          alt=""
          width="1448"
          height="1086"
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="project-card-topline">
        <StatusPill project={project} locale={locale} />
      </div>
      <p className="project-practice">
        {localized(practiceLabels[project.practice], locale)}
      </p>
      <h3>
        <a href={projectPath(project.id, locale)}>{project.title}</a>
      </h3>
      <p>{localized(project.summary, locale)}</p>
      <dl>
        <div>
          <dt>{content.role}</dt>
          <dd>{localized(project.role, locale)}</dd>
        </div>
        <div>
          <dt>{content.stack}</dt>
          <dd>
            {(project.cardStack ?? project.stack.slice(0, 4)).join(" · ")}
          </dd>
        </div>
      </dl>
      <a className="text-link" href={projectPath(project.id, locale)}>
        {content.viewCaseStudy}
      </a>
    </article>
  );
}

function PageIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-lead">{lead}</p>
    </section>
  );
}

function HomePage({ locale }: { locale: Locale }) {
  const isFrench = locale === "fr";
  const featured = selectedProjectIds
    .map((id) => projectById(id))
    .filter((project): project is Project => Boolean(project));
  const heroLines = isFrench
    ? ["Recherche en sécurité", "Ingénierie IA", "Systèmes logiciels"]
    : ["Security research", "AI engineering", "Software systems"];

  useEffect(() => {
    const syncVisibility = () => {
      document.body.classList.toggle("is-document-hidden", document.hidden);
    };

    document.addEventListener("visibilitychange", syncVisibility);
    syncVisibility();

    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      document.body.classList.remove("is-document-hidden");
    };
  }, []);

  return (
    <>
      <section className="hero-section" aria-labelledby="hero-title">
        <svg
          className="hero-trace-field hero-trace-desktop"
          viewBox="0 0 1000 700"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path className="hero-trace hero-trace-one" d="M0 132H238V254H418" />
          <path
            className="hero-trace hero-trace-two"
            d="M1000 86H826V198H694V318"
          />
          <path
            className="hero-trace hero-trace-three"
            d="M112 700V584H286V516H472"
          />
        </svg>
        <svg
          className="hero-trace-field hero-trace-mobile"
          viewBox="0 0 390 760"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path className="hero-trace hero-trace-one" d="M0 126H82V206H164" />
          <path
            className="hero-trace hero-trace-two"
            d="M390 264H304V348H242"
          />
          <path
            className="hero-trace hero-trace-three"
            d="M44 760V664H126V606H214"
          />
        </svg>
        <div className="hero-content">
          <h1 id="hero-title" aria-label={heroLines.join(" ")}>
            {heroLines.map((line, index) => (
              <span key={line}>
                {line}
                {index < heroLines.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="hero-lead">
            {isFrench
              ? "Je mène des recherches en cybersécurité et du red teaming sur le Web, les applications, les protocoles crypto et l’IA. Je développe aussi des systèmes d’IA agentiques et des logiciels full-stack."
              : "I work on cybersecurity research and red teaming across the web, applications, crypto protocols, and AI. I also build agentic AI systems and full-stack software."}
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={workPath(locale)}>
              {isFrench ? "Voir les réalisations" : "View work"}
            </a>
            <a className="button button-secondary" href="#expertise">
              {isFrench ? "Explorer les expertises" : "Explore expertise"}
            </a>
          </div>
          <p className="engagement-scope">{engagementScope[locale]}</p>
        </div>
        <div className="hero-index" aria-hidden="true">
          <span data-index="01" />
          <span className="hero-index-line" />
          <span data-index="03" />
        </div>
      </section>

      <section
        className="section-shell expertise-section"
        id="expertise"
        aria-labelledby="expertise-title"
      >
        <div className="section-heading">
          <p className="eyebrow">{isFrench ? "Expertises" : "Expertise"}</p>
          <h2 id="expertise-title">
            {isFrench ? "Domaines d’expertise" : "Areas of expertise"}
          </h2>
        </div>
        <div className="practice-grid">
          {(["software", "ai", "security"] as Practice[]).map(
            (practice, index) => (
              <article className="practice-card" key={practice}>
                <span className="practice-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>
                  <a href={practicePath(practice, locale)}>
                    {localized(practicePages[practice].title, locale)}
                  </a>
                </h3>
                <p>{localized(practicePages[practice].lead, locale)}</p>
                <a className="text-link" href={practicePath(practice, locale)}>
                  {isFrench ? "Voir cette expertise" : "View this practice"}
                </a>
              </article>
            ),
          )}
        </div>
      </section>

      <BifrostSpotlight locale={locale} />

      <section
        className="section-shell selected-section"
        aria-labelledby="selected-title"
      >
        <div className="section-heading compact-heading">
          <p className="eyebrow">
            {isFrench ? "Réalisations sélectionnées" : "Selected work"}
          </p>
          <h2 id="selected-title">
            {isFrench
              ? "Du code, des systèmes et des applications"
              : "Code, systems, and applications"}
          </h2>
          <p>
            {isFrench
              ? "Applications web, outils open source et travaux de recherche."
              : "Web applications, open-source tools, and research."}
          </p>
        </div>
        <div className="project-grid">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} locale={locale} />
          ))}
        </div>
        <a
          className="button button-secondary section-action"
          href={workPath(locale)}
        >
          {isFrench ? "Toutes les réalisations" : "All work"}
        </a>
      </section>

      <section className="evidence-band" aria-labelledby="evidence-title">
        <div className="evidence-heading">
          <p className="eyebrow">{isFrench ? "Ressources" : "Resources"}</p>
          <h2 id="evidence-title">
            {isFrench
              ? "Rapports, code et versions publiées"
              : "Reports, code, and releases"}
          </h2>
        </div>
        <div className="evidence-grid">
          {evidenceItems[locale].map((item) => (
            <article key={item.title}>
              <span className="evidence-marker" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href={item.url}>{ui[locale].viewEvidence}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="publication-feature" aria-labelledby="home-ipi-title">
        <div>
          <p className="eyebrow">
            {isFrench
              ? "Recherche publiée · Sécurité des agents IA"
              : "Published research · AI agent security"}
          </p>
          <h2 id="home-ipi-title">{ipiArticle[locale].title}</h2>
          <p>{ipiArticle[locale].description}</p>
        </div>
        <div className="publication-actions">
          <a className="button button-primary" href={ipiArticle[locale].path}>
            {isFrench ? "Lire l’étude de cas" : "Read the case study"}
          </a>
          <a
            className="text-link"
            href={projectPath("security-reviews", locale)}
          >
            {isFrench
              ? "Explorer mes travaux en cybersécurité"
              : "Explore my cybersecurity work"}
          </a>
        </div>
      </section>

      <section
        className="section-shell writing-preview"
        aria-labelledby="writing-preview-title"
      >
        <div>
          <p className="eyebrow">{isFrench ? "Publication" : "Writing"}</p>
          <h2 id="writing-preview-title">AI Adoption Playbook</h2>
        </div>
        <div>
          <p>
            {isFrench
              ? "Un guide interactif pour choisir entre assistance IA, automatisation, aide à la décision et agents métier autonomes, avec des pilotes, des contrôles et des exigences de gouvernance."
              : "An interactive guide for choosing between AI assistance, workflow automation, decision support, and autonomous business agents, with pilots, controls, and governance requirements."}
          </p>
          <a
            className="text-link"
            href={
              isFrench
                ? "https://musyg.github.io/ai-adoption-playbook/fr/"
                : "https://musyg.github.io/ai-adoption-playbook/"
            }
          >
            {isFrench ? "Ouvrir le guide" : "Open the guide"}
          </a>
        </div>
      </section>

      <section className="contact-cta" aria-labelledby="contact-cta-title">
        <p className="eyebrow">
          {isFrench ? "Contact professionnel" : "Professional contact"}
        </p>
        <h2 id="contact-cta-title">
          {isFrench
            ? "Échangeons autour d’un projet d’ingénierie, d’IA ou de recherche en sécurité"
            : "Discuss an engineering, AI, or security research project"}
        </h2>
        <a className="button button-primary" href={contactPath(locale)}>
          {isFrench ? "Me contacter" : "Get in touch"}
        </a>
      </section>
    </>
  );
}

function WorkPage({ locale }: { locale: Locale }) {
  const content = ui[locale];
  const isFrench = locale === "fr";
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");

  useEffect(() => {
    const readFilter = () => {
      const requested = new URLSearchParams(window.location.search).get(
        "filter",
      ) as ProjectFilter | null;
      setActiveFilter(
        requested && projectFilters.includes(requested) ? requested : "all",
      );
    };

    readFilter();
    window.addEventListener("popstate", readFilter);
    return () => window.removeEventListener("popstate", readFilter);
  }, []);

  const updateFilter = (filter: ProjectFilter) => {
    const nextUrl = new URL(window.location.href);

    if (filter === "all") {
      nextUrl.searchParams.delete("filter");
    } else {
      nextUrl.searchParams.set("filter", filter);
    }

    window.history.pushState({}, "", nextUrl);
    setActiveFilter(filter);
  };

  const visible =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.filters.includes(activeFilter));

  return (
    <>
      <PageIntro
        eyebrow={isFrench ? "Index des réalisations" : "Work index"}
        title={isFrench ? "Des réalisations documentées" : "Documented work"}
        lead={
          isFrench
            ? "Retrouvez mon rôle, les technologies utilisées et l’état de chaque projet, ainsi que les dépôts, études de cas et démonstrations disponibles."
            : "Explore my role, the technologies used, and each project’s status, alongside available repositories, case studies, and demos."
        }
      />
      <section
        className="section-shell work-index"
        aria-label={content.filters}
      >
        <div className="filter-group" role="group" aria-label={content.filters}>
          {projectFilters.map((filter) => {
            const selected = filter === activeFilter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => updateFilter(filter)}
              >
                {localized(filterLabels[filter], locale)}
                {selected ? ` (${content.selected})` : ""}
              </button>
            );
          })}
        </div>
        {visible.length > 0 ? (
          <div className="project-grid work-grid">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} locale={locale} />
            ))}
          </div>
        ) : (
          <p className="empty-state">{content.noProjects}</p>
        )}
      </section>
    </>
  );
}

function ProjectPage({
  locale,
  project,
}: {
  locale: Locale;
  project: Project;
}) {
  const content = ui[locale];
  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const isCelo = project.id === "celo-credentials";
  const isPersistentMemory = project.id === "persistent-memory";
  const sectionTitle = (section: SectionKey) =>
    isPersistentMemory && section === "limitations"
      ? locale === "fr"
        ? "Utilisation et intégration"
        : "Usage and integration"
      : localized(sectionLabels[section], locale);
  const orderedSections: SectionKey[] = isPersistentMemory
    ? [
        "summary",
        "results",
        ...sectionOrder.filter(
          (section) => section !== "summary" && section !== "results",
        ),
      ]
    : sectionOrder;
  const heroLinks = isPersistentMemory
    ? project.links.filter(
        (link) =>
          link.url === "/demos/persistent-memory/?lang=en" ||
          link.url === "https://github.com/Musyg/persistent-memory",
      )
    : project.links;
  const visibleSections = orderedSections.filter(
    (section) =>
      !(isCelo && section === "results") &&
      (section === "evidence" || project.sections[section][locale].length > 0),
  );

  return (
    <>
      <section className="case-hero">
        <a className="back-link" href={workPath(locale)}>
          {content.backToWork}
        </a>
        <div className="case-hero-grid">
          <div>
            <p className="eyebrow">
              {localized(practiceLabels[project.practice], locale)}
            </p>
            {project.id === "security-reviews" ? (
              <img
                className="security-review-case-mark"
                src="/security-review-mark.svg"
                alt=""
                width="48"
                height="48"
                aria-hidden="true"
              />
            ) : null}
            {project.brandImage && (
              <img
                className="case-brand-image"
                src={project.brandImage}
                alt=""
                width="1448"
                height="1086"
                decoding="async"
              />
            )}
            <h1>{project.title}</h1>
            <p className="page-lead">{localized(project.summary, locale)}</p>
            <nav className="case-actions" aria-label={content.externalLinks}>
              {heroLinks.map((link) => (
                <a
                  className="button button-secondary"
                  href={publicLinkUrl(link, locale)}
                  key={link.url}
                >
                  {localized(link.label, locale)}
                </a>
              ))}
              {isPersistentMemory && (
                <a
                  className="button button-secondary"
                  href="#persistent-memory-results"
                >
                  {locale === "fr"
                    ? "Voir les trois résultats clés"
                    : "Explore the three key results"}
                </a>
              )}
            </nav>
          </div>
          <dl className="metadata-rail">
            {project.status && (
              <div>
                <dt>{content.status}</dt>
                <dd>{localized(statusLabels[project.status], locale)}</dd>
              </div>
            )}
            <div>
              <dt>{content.role}</dt>
              <dd>{localized(project.role, locale)}</dd>
            </div>
            {project.projectStart && (
              <div>
                <dt>{content.projectStart}</dt>
                <dd>{localized(project.projectStart, locale)}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {isCelo && <CeloOverview locale={locale} project={project} />}
      {project.id === "security-reviews" && (
        <SecurityOverview locale={locale} />
      )}
      {project.id === "mikasshop" && <MikaOverview locale={locale} />}
      {project.id === "pedi-sense" && <PediOverview locale={locale} />}
      {project.id === "inaricom" && <InaricomOverview locale={locale} />}
      <div className="case-layout">
        <aside className="case-stack" aria-label={content.stack}>
          <h2>{content.stack}</h2>
          <ul>
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {(isCelo || isPersistentMemory) && (
            <nav
              className="case-toc"
              aria-label={
                locale === "fr"
                  ? "Dans cette étude de cas"
                  : "In this case study"
              }
            >
              <h2>{locale === "fr" ? "Approfondir" : "Explore the details"}</h2>
              <ul>
                {visibleSections.map((section) => (
                  <li key={section}>
                    <a className="text-link" href={`#${project.id}-${section}`}>
                      {sectionTitle(section)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
        <article className="case-body">
          {visibleSections.map((section, index) => (
            <section key={section} aria-labelledby={`${project.id}-${section}`}>
              <span className="section-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 id={`${project.id}-${section}`}>{sectionTitle(section)}</h2>
              {isPersistentMemory && section === "results" ? (
                <PersistentMemoryResults locale={locale} project={project} />
              ) : (
                project.sections[section][locale].map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))
              )}
              {section === "evidence" ? (
                <ul className="evidence-links">
                  {project.links.map((link) => (
                    <li key={link.url}>
                      <a href={publicLinkUrl(link, locale)}>
                        {localized(link.label, locale)}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </article>
      </div>

      <section className="next-project">
        <p className="eyebrow">{content.nextProject}</p>
        <h2>{nextProject.title}</h2>
        <a
          className="button button-secondary"
          href={projectPath(nextProject.id, locale)}
        >
          {content.viewCaseStudy}
        </a>
      </section>
    </>
  );
}

function PracticePage({
  locale,
  practice,
}: {
  locale: Locale;
  practice: Practice;
}) {
  const page = practicePages[practice];
  const engagement = engagements[practice][locale];
  const related = page.projectIds
    .map((id) => projectById(id))
    .filter((project): project is Project => Boolean(project));
  const isFrench = locale === "fr";

  return (
    <>
      <PageIntro
        eyebrow={isFrench ? "Expertise" : "Practice"}
        title={localized(page.title, locale)}
        lead={localized(page.lead, locale)}
      />
      {practice === "software" && <BifrostSpotlight locale={locale} />}
      <section
        className="section-shell practice-details engagement-section"
        aria-labelledby="engagement-title"
      >
        <div className="capability-list">
          <p className="eyebrow">
            {isFrench ? "Missions freelance" : "Freelance engagements"}
          </p>
          <h2 id="engagement-title">{engagement.title}</h2>
          <p>{engagement.introduction}</p>
          <ul>
            {engagement.needs.map((need) => (
              <li key={need}>{need}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>
            {isFrench ? "Méthode et livrables" : "Approach and deliverables"}
          </h3>
          <p>{engagement.method}</p>
          <p>{engagement.deliverables}</p>
          <p>{engagementScope[locale]}</p>
          <a className="button button-primary" href={contactPath(locale)}>
            {engagement.action}
          </a>
          {practice === "ai" ? (
            <p>
              <a className="text-link" href={practicePath("security", locale)}>
                {isFrench
                  ? "Faire évaluer la sécurité de vos agents IA"
                  : "Assess your AI agents’ security"}
              </a>
            </p>
          ) : null}
          {practice === "security" ? (
            <p>
              <a className="text-link" href={practicePath("ai", locale)}>
                {isFrench
                  ? "Découvrir mon travail d’ingénierie IA"
                  : "Explore my AI engineering work"}
              </a>
            </p>
          ) : null}
        </div>
      </section>
      <section className="section-shell practice-details">
        <div className="capability-list">
          <p className="eyebrow">{isFrench ? "Périmètre" : "Scope"}</p>
          <h2>{isFrench ? "Capacités appliquées" : "Applied capabilities"}</h2>
          <ul>
            {page.capabilities[locale].map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </div>
        <div className="evidence-list">
          <p className="eyebrow">{isFrench ? "En pratique" : "In practice"}</p>
          <h2>
            {isFrench
              ? "Projets et contributions"
              : "Projects and contributions"}
          </h2>
          {practice === "security" && (
            <p>
              {isFrench
                ? "Je dirige la recherche en cybersécurité chez "
                : "As Lead Researcher at "}
              <a
                className="text-link"
                href="https://inaricom.com/a-propos/#recherche"
              >
                Inaricom
              </a>
              {isFrench
                ? " en tant que Lead Researcher. Mes travaux portent notamment sur la sécurité des sites web, des applications et des agents IA."
                : ", I direct the company’s cybersecurity research. My work includes the security of websites, applications and AI agents."}
            </p>
          )}
          <ul>
            {practice === "security" && (
              <li>
                <a className="text-link" href={ipiArticle[locale].path}>
                  {isFrench
                    ? "Injection indirecte : étude de cas Gray Swan"
                    : "Indirect prompt injection: Gray Swan case study"}
                </a>
              </li>
            )}
            {Array.isArray(page.evidence)
              ? page.evidence.map((link) => (
                  <li key={link.url}>
                    <a className="text-link" href={publicLinkUrl(link, locale)}>
                      {localized(link.label, locale)}
                    </a>
                  </li>
                ))
              : page.evidence[locale].map((evidence) => (
                  <li key={evidence}>{evidence}</li>
                ))}
          </ul>
        </div>
      </section>
      <section
        className="section-shell related-work"
        aria-labelledby="related-title"
      >
        <div className="section-heading compact-heading">
          <p className="eyebrow">
            {isFrench ? "Réalisations liées" : "Related work"}
          </p>
          <h2 id="related-title">
            {isFrench ? "Des exemples documentés" : "Documented examples"}
          </h2>
        </div>
        <div className="project-grid">
          {related.map((project) => (
            <ProjectCard key={project.id} project={project} locale={locale} />
          ))}
        </div>
      </section>
      {practice === "security" ? <SecurityProfiles locale={locale} /> : null}
    </>
  );
}

function WritingPage({ locale }: { locale: Locale }) {
  const isFrench = locale === "fr";

  return (
    <>
      <PageIntro
        eyebrow={isFrench ? "Publications techniques" : "Technical writing"}
        title={
          isFrench
            ? "Partager les choix et les méthodes"
            : "Sharing decisions and methods"
        }
        lead={
          isFrench
            ? "J’y partage des méthodes, des choix d’architecture et des retours techniques pour passer d’une idée à sa mise en œuvre."
            : "I share methods, architecture decisions, and technical insights to help move from an idea to implementation."
        }
      />
      <section
        className="publication-feature"
        aria-labelledby="ipi-publication-title"
      >
        <div>
          <p className="eyebrow">
            {isFrench
              ? "Étude de cas · Sécurité des agents IA"
              : "Case study · AI agent security"}
          </p>
          <h2 id="ipi-publication-title">{ipiArticle[locale].title}</h2>
          <p>{ipiArticle[locale].description}</p>
        </div>
        <div className="publication-actions">
          <a className="button button-primary" href={ipiArticle[locale].path}>
            {isFrench ? "Lire l’étude de cas" : "Read the case study"}
          </a>
        </div>
      </section>
      <section className="publication-feature">
        <div>
          <p className="eyebrow">
            {isFrench ? "Guide interactif" : "Interactive guide"}
          </p>
          <h2>AI Adoption Playbook</h2>
          <p>
            {isFrench
              ? "Le guide aide à choisir entre assistance IA, automatisation de processus, aide à la décision et agents métier autonomes. Il couvre des cas d’usage réalistes, la conception de pilotes, les preuves, les contrôles ainsi que les exigences applicables en Suisse et dans l’Union européenne."
              : "The guide helps choose between AI assistance, workflow automation, decision support, and autonomous business agents. It covers realistic use cases, pilot design, evidence, controls, and Swiss and EU governance requirements."}
          </p>
        </div>
        <div className="publication-actions">
          <a
            className="button button-primary"
            href={
              isFrench
                ? "https://musyg.github.io/ai-adoption-playbook/fr/"
                : "https://musyg.github.io/ai-adoption-playbook/"
            }
          >
            {isFrench ? "Ouvrir le guide" : "Open the guide"}
          </a>
          <a
            className="button button-secondary"
            href="https://github.com/Musyg/ai-adoption-playbook"
          >
            {isFrench ? "Voir le dépôt" : "View repository"}
          </a>
        </div>
      </section>
    </>
  );
}

function AboutPage({ locale }: { locale: Locale }) {
  const isFrench = locale === "fr";
  const biography = aboutCopy[locale];
  const principles = isFrench
    ? [
        [
          "Périmètre",
          "Je précise mon rôle, ce que j’ai réalisé et l’état du projet.",
        ],
        [
          "Documentation",
          "Je donne accès aux dépôts, versions publiées, tests et démonstrations disponibles.",
        ],
        [
          "Séparation",
          "Je distingue mes travaux de recherche et de red teaming de la sécurisation des systèmes que je développe.",
        ],
      ]
    : [
        [
          "Scope",
          "I describe my role, what I contributed, and the project’s status.",
        ],
        [
          "Documentation",
          "I link to available repositories, releases, tests, and demos.",
        ],
        [
          "Separation",
          "I distinguish my research and red teaming work from securing the systems I develop.",
        ],
      ];

  return (
    <>
      <PageIntro
        eyebrow={isFrench ? "À propos" : "About"}
        title="Gilles Musy"
        lead={biography.introduction}
      />
      <div className="section-shell about-narrative">
        {biography.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <section className="section-shell principles-grid">
        {principles.map(([title, text], index) => (
          <article key={title}>
            <span className="section-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </>
  );
}

function ContactPage({ locale }: { locale: Locale }) {
  const isFrench = locale === "fr";

  return (
    <>
      <PageIntro
        eyebrow={isFrench ? "Contact professionnel" : "Professional contact"}
        title={isFrench ? "Prenons contact" : "Get in touch"}
        lead={
          isFrench
            ? "Développement, ingénierie IA ou tests de sécurité : décrivez votre besoin. Je travaille en freelance avec des équipes partout dans le monde."
            : "Development, AI engineering or security testing: tell me about your needs. I work with teams worldwide as a freelancer."
        }
      />
      <ContactForm locale={locale} />
      <section
        className="profile-section contact-profiles"
        aria-label={isFrench ? "Canaux publics" : "Public channels"}
      >
        <div>
          <h2>{isFrench ? "Me retrouver ailleurs" : "Find me elsewhere"}</h2>
        </div>
        <div className="profile-list">
          {professionalProfiles.map((profile) => (
            <a href={profile.url} key={profile.name}>
              <span className="profile-identity">
                <PlatformLogo platform={profile.platform} />
                <span className="profile-identity-text">
                  <strong>{profile.name}</strong>
                  <small>{profile.handle}</small>
                </span>
              </span>
              <span>{localized(profile.association, locale)}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

function NotFoundPage({ locale }: { locale: Locale }) {
  const content = ui[locale];

  return (
    <section className="not-found">
      <p className="error-code">404</p>
      <h1>{content.notFoundTitle}</h1>
      <p>{content.notFoundText}</p>
      <a className="button button-primary" href={homePath(locale)}>
        {content.homeAction}
      </a>
    </section>
  );
}

export default function App({ pathname }: AppProps) {
  const runtimePath =
    pathname ??
    (typeof window === "undefined" ? "/" : window.location.pathname);
  const route = routeFor(runtimePath);

  useEffect(() => {
    document.documentElement.lang = route.locale;
    document.title = route.title;
  }, [route.locale, route.title]);

  let page;

  switch (route.kind) {
    case "home":
      page = <HomePage locale={route.locale} />;
      break;
    case "work":
      page = <WorkPage locale={route.locale} />;
      break;
    case "project": {
      const project = route.projectId
        ? projectById(route.projectId)
        : undefined;
      page = project ? (
        <ProjectPage locale={route.locale} project={project} />
      ) : (
        <NotFoundPage locale={route.locale} />
      );
      break;
    }
    case "practice":
      page = route.practice ? (
        <PracticePage locale={route.locale} practice={route.practice} />
      ) : (
        <NotFoundPage locale={route.locale} />
      );
      break;
    case "writing":
      page = <WritingPage locale={route.locale} />;
      break;
    case "article":
      page = <IpiArticle locale={route.locale} />;
      break;
    case "about":
      page = <AboutPage locale={route.locale} />;
      break;
    case "contact":
      page = <ContactPage locale={route.locale} />;
      break;
    default:
      page = <NotFoundPage locale={route.locale} />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        {ui[route.locale].skip}
      </a>
      <Header route={route} />
      <main id="main">{page}</main>
      <Footer locale={route.locale} />
    </>
  );
}
