import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { ProjectCover } from './DesignProjectCard';
import { designCategories, projectsIn, type DesignProject } from '../lib/design';
import { useSectionNav } from '../lib/useSectionNav';

// The Design overview (/design): white, wide and clear. A short header, then every section's
// projects as large covers, two side by side. A floating switch at the bottom jumps between
// sections. Content: content/design/* and content/design-categories.yml. Styles: src/styles/design5.css.
// (The previous version of this page is kept as a draft: src/app/pages/_design-old.tsx.)

const sections = designCategories.filter((category) => projectsIn(category.id).length > 0);
const SECTION_IDS = sections.map((section) => section.id);
const pad = (n: number) => String(n).padStart(2, '0');
const letter = (n: number) => String.fromCharCode(65 + n); // sections are lettered A, B, …; projects numbered 01, 02, …
const projectLink = (project: DesignProject) => `/design/${project.category}/${project.slug}`;

// The line of text under the "Design Work" title — edit it here.
const INTRO = 'Human-centered research, UX and visual design, and AI-assisted interactive systems, built and evaluated with real users.';

// Wider than the other pages, so the covers get most of the screen.
const container = 'mx-auto max-w-[1760px] px-4 sm:px-6 md:px-8 xl:px-10';

export default function DesignPage() {
  const { active, scrollTo } = useSectionNav(SECTION_IDS);
  const root = useRef<HTMLDivElement>(null);

  // Marks <html> while this page is open (top-bar tint — see design5.css).
  useEffect(() => {
    document.documentElement.dataset.d5 = '';
    return () => {
      delete document.documentElement.dataset.d5;
    };
  }, []);

  // Cards fade up as they scroll into view.
  useEffect(() => {
    const cards = root.current?.querySelectorAll('.d5-card') ?? [];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -6% 0px' },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="d5 min-h-screen pb-28">
      {/* ── Page header: label, title, a short intro; the counts sit on the right ─ */}
      <header className={`${container} pb-10 pt-10 md:pb-14 md:pt-16`}>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="d5-up d5-mono mb-5 flex items-center gap-2.5 text-[var(--muted)] md:mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Portfolio
            </p>
            <h1 className="d5-up text-[clamp(44px,5.6vw,88px)] font-semibold leading-[0.95] tracking-[-0.045em]" style={{ '--i': 1 } as CSSProperties}>
              Design Work
            </h1>
            <p
              className="d5-up mt-6 max-w-[54ch] text-[16px] leading-[26px] tracking-[-0.01em] text-[var(--muted)] md:mt-7 md:text-[17px] md:leading-[28px]"
              style={{ '--i': 2 } as CSSProperties}
            >
              {INTRO}
            </p>
          </div>

          {/* Right side: links to the sections */}
          <div className="d5-up w-full lg:w-[440px] lg:flex-shrink-0 lg:pb-1" style={{ '--i': 3 } as CSSProperties}>
            <nav>
              {sections.map((category, s) => (
                <button
                  key={category.id}
                  onClick={() => scrollTo(category.id)}
                  className="d5-jump group flex w-full items-baseline gap-4 border-t border-[var(--line)] py-3 text-left last:border-b"
                >
                  <span className="d5-mono text-[var(--accent)]">{letter(s)}</span>
                  <span className="flex-1 text-[16px] font-medium tracking-[-0.02em] transition-colors group-hover:text-[var(--accent)]">{category.label}</span>
                  <span className="d5-down text-[15px]">↓</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* ── Sections ───────────────────────────────────────────────────────── */}
      {sections.map((category, s) => {
        // A section shows its first `preview` projects (content/design-categories.yml); without one, all of them.
        // "View all" opens the section's own page with everything.
        const projects = projectsIn(category.id).slice(0, category.preview ?? Infinity);
        return (
          <section key={category.id} id={category.id} className={`${container} pb-14 md:pb-20`}>
            <div className="mb-6 flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-[#e2e2e4] pt-4 md:mb-6">
              <span className="d5-mono text-[var(--accent)]">{letter(s)}</span>
              <h2 className="text-[22px] font-semibold tracking-[-0.03em] md:text-[28px]">{category.label}</h2>
              {category.description && (
                <p className="ml-auto hidden max-w-[60ch] text-right text-[14px] tracking-[-0.01em] text-[var(--muted)] xl:block">{category.description}</p>
              )}
              <Link
                to={`/design/${category.id}`}
                className={`d5-all whitespace-nowrap text-[14px] font-medium tracking-[-0.01em] ${category.description ? 'ml-auto xl:ml-3' : 'ml-auto'}`}
              >
                View all <span>→</span>
              </Link>
            </div>

            <div className="d5-grid grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 xl:gap-x-7 xl:gap-y-10">
              {projects.map((project, n) => (
                <Link key={project.slug} to={projectLink(project)} className="d5-card group block" style={{ '--col': n % 2 } as CSSProperties}>
                  <div className="d5-cover">
                    <ProjectCover project={project} className="h-full w-full" />
                    {project.draft && (
                      <span className="absolute left-3 top-3 rounded bg-[#fef3c7] px-2 py-0.5 text-[11px] font-semibold text-[#92400e]">Draft</span>
                    )}
                    <span className="d5-view">View case study ↗</span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-4 px-1">
                    <span className="d5-mono text-[var(--muted)]">{pad(n + 1)}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="d5-title text-[19px] font-semibold leading-[1.2] tracking-[-0.025em] md:text-[22px]">{project.title}</h3>
                      {project.summary && <p className="mt-1 line-clamp-1 text-[14px] leading-[22px] text-[var(--muted)]">{project.summary}</p>}
                    </div>
                    <span className="d5-mono hidden text-right text-[var(--muted)] sm:block">
                      {project.type}
                      {project.type && project.year && <br />}
                      {project.year}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      {/* ── Floating section switch ────────────────────────────────────────── */}
      {sections.length > 1 && (
        <nav className="d5-switch" aria-label="Sections">
          {sections.map((category, s) => (
            <button key={category.id} onClick={() => scrollTo(category.id)} className={active === category.id ? 'is-on' : ''}>
              <span className="n">{letter(s)}</span>
              {category.label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
