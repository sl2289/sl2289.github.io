import { Link, useLocation } from 'react-router';
import { aboutPage, designTrials, homePage } from '../lib/pages';

// Small amber dot after the label of a draft page (only ever shown in dev).
const draftDot = <span title="Draft" className="ml-1 inline-block h-1.5 w-1.5 -translate-y-1.5 rounded-full bg-[#f59e0b]" />;

export default function Navigation() {
  const location = useLocation();

  // The name links to the top of the current section: /design/ux/x → /design, /research → /research.
  const sectionRoot = `/${location.pathname.split('/')[1] ?? ''}`;

  const isActive = (path: string) => {
    // Sub-pages (e.g. /design/ux/…) keep their section highlighted.
    return location.pathname === path || (path !== '/' && location.pathname.startsWith(`${path}/`));
  };

  return (
    <>
      <style>{`
        @keyframes nav-underline-sway {
          0% { transform: translateX(0); }
          20% { transform: translateX(-5px); }
          45% { transform: translateX(4px); }
          70% { transform: translateX(-2px); }
          100% { transform: translateX(0); }
        }
      `}</style>
      <div data-topbar className="sticky top-0 z-50 w-full border-b border-[rgba(0,0,0,0.05)] bg-[rgba(247,247,247,0.4)] backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex max-w-[1536px] flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:px-8 md:py-6">
        <Link to={sectionRoot} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-semibold text-[16px] text-[#171717] tracking-[-0.7125px]">
          Shengyang Luo
        </Link>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6 md:gap-8">
          {homePage && (
          <Link
            to="/"
            className="font-medium text-[14px] tracking-[-0.1504px] relative"
          >
            <span className={isActive('/') ? 'text-[#171717]' : 'text-[#737373]'}>Home</span>
            {homePage.draft && draftDot}
            {isActive('/') && (
              <div className="absolute -bottom-[8px] left-0 right-0 h-[2px] bg-[#3b82f6] [animation:nav-underline-sway_0.36s_ease-out] md:-bottom-[25px]" />
            )}
          </Link>
          )}

          <Link
            to="/research"
            className="font-medium text-[14px] tracking-[-0.1504px] relative"
          >
            <span className={isActive('/research') ? 'text-[#171717]' : 'text-[#737373]'}>Research</span>
            {isActive('/research') && (
              <div className="absolute -bottom-[8px] left-0 right-0 h-[2px] bg-[#3b82f6] [animation:nav-underline-sway_0.36s_ease-out] md:-bottom-[25px]" />
            )}
          </Link>

          <Link
            to="/design"
            className="font-medium text-[14px] tracking-[-0.1504px] relative"
          >
            <span className={isActive('/design') ? 'text-[#171717]' : 'text-[#737373]'}>Design</span>
            {isActive('/design') && (
              <div className="absolute -bottom-[8px] left-0 right-0 h-[2px] bg-[#3b82f6] [animation:nav-underline-sway_0.36s_ease-out] md:-bottom-[25px]" />
            )}
          </Link>

          {designTrials.map((trial) => (
          <Link
            key={trial.path}
            to={trial.path}
            className="font-medium text-[14px] tracking-[-0.1504px] relative"
          >
            <span className={isActive(trial.path) ? 'text-[#171717]' : 'text-[#737373]'}>{trial.label}</span>
            {trial.page.draft && draftDot}
            {isActive(trial.path) && (
              <div className="absolute -bottom-[8px] left-0 right-0 h-[2px] bg-[#3b82f6] [animation:nav-underline-sway_0.36s_ease-out] md:-bottom-[25px]" />
            )}
          </Link>
          ))}

          {aboutPage && (
          <Link
            to="/about"
            className="font-medium text-[14px] tracking-[-0.1504px] relative"
          >
            <span className={isActive('/about') ? 'text-[#171717]' : 'text-[#737373]'}>About</span>
            {aboutPage.draft && draftDot}
            {isActive('/about') && (
              <div className="absolute -bottom-[8px] left-0 right-0 h-[2px] bg-[#3b82f6] [animation:nav-underline-sway_0.36s_ease-out] md:-bottom-[25px]" />
            )}
          </Link>
          )}
        </nav>
      </div>
      </div>
    </>
  );
}
