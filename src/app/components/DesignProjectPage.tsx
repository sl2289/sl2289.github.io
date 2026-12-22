import { useEffect, type MouseEvent } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { designCategories, designProjects } from '../lib/design';
import { backLink, bodyText } from './typography';

export default function DesignProjectPage() {
  const { category: categoryId, slug } = useParams();
  const project = designProjects.find((p) => p.slug === slug && p.category === categoryId);
  const category = designCategories.find((c) => c.id === categoryId);

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Links to other pages of this site inside the write-up (e.g. a "next project" hotspot)
  // switch pages in place instead of reloading the whole site.
  const followInternalLink = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as HTMLElement).closest('a');
    const href = link?.getAttribute('href');
    if (!href || !href.startsWith('/') || href.startsWith('//') || link?.target === '_blank') return;
    event.preventDefault();
    navigate(href);
  };

  if (!project) return <Navigate to={category ? `/design/${category.id}` : '/design'} replace />;

  const meta = [
    { label: 'Year', value: project.year },
    { label: 'Role', value: project.role },
    { label: 'Tools', value: project.tools },
  ].filter((item) => item.value);

  return (
    <div className="bg-[#f7f7f7] min-h-screen">
      <article className="mx-auto max-w-[1080px] px-4 py-12 sm:px-6 md:px-10 md:py-20 md:pt-[73px]">
        <Link
          to={`/design/${project.category}`}
          className={backLink}
        >
          ← Back to {category?.title ?? category?.label ?? 'Design'}
        </Link>

        <header className="mb-10 md:mb-14">
          {project.draft && (
            <span className="mb-3 inline-block rounded bg-[#fef3c7] px-2 py-0.5 text-[11px] font-semibold text-[#92400e]">
              Draft — only visible while running locally
            </span>
          )}
          {project.type && (
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.6px] text-[#707070]">{project.type}</p>
          )}
          <h1 className="text-[24px] font-semibold leading-tight tracking-[-0.3px] text-[#171717] md:text-[30px] md:leading-[38px]">
            {project.title}
          </h1>
          {project.summary && (
            <p className={`mt-3 max-w-[720px] ${bodyText}`}>{project.summary}</p>
          )}
          {meta.length > 0 && (
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-t border-[#e5e5e5] pt-5">
              {meta.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#a3a3a3]">{label}</dt>
                  <dd className="mt-1 text-[13px] text-[#171717]">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        {/* Free-form layout from content/design/<slug>/index.md — styles in src/styles/design.css */}
        <div className="design-prose" onClick={followInternalLink} dangerouslySetInnerHTML={{ __html: project.bodyHtml }} />
      </article>
    </div>
  );
}
