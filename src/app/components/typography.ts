// Shared text styles so Research and Design pages stay consistent.

// Page container: same width and padding on every page.
export const pageContainer = 'mx-auto max-w-[1320px] px-4 py-12 sm:px-6 md:px-8 md:py-20 md:pt-[73px]';

// Design overview / category pages: wider, so the project covers get more of the screen.
export const wideContainer = 'mx-auto max-w-[1400px] px-4 py-12 sm:px-6 md:px-8 md:py-20 md:pt-[73px]';

// Right-hand "On This Page" column: same width and breakpoint on Research and Design so it
// stays in the same spot when switching pages. Wide enough for the longest Design label on one line.
export const sidebarColumn = 'hidden w-[232px] flex-shrink-0 xl:ml-auto xl:block';

// Section headings ("About Me", "Publications", "Design Work", "MR", …).
export const sectionHeading =
  'mb-5 text-[22px] font-semibold leading-tight tracking-[-0.2px] text-[#171717] md:mb-6 md:text-[26px] md:leading-[32px]';

// Intro / body paragraphs (About Me text, page descriptions).
export const bodyText = 'text-[14px] leading-[24px] tracking-[-0.15px] text-[#525252] md:text-[15px] md:leading-[26px]';

// "← Back to …" links.
export const backLink =
  'mb-6 inline-block text-[13px] font-medium tracking-[-0.1px] text-[#737373] transition-colors hover:text-[#171717] md:mb-8';

// Right-hand "On This Page" sidebar.
export const sidebarHeading = 'mb-3 text-[12px] font-semibold uppercase tracking-[0.5px] text-[#737373]';
export const sidebarItem = 'block w-full whitespace-nowrap text-left text-[13px] font-medium tracking-[-0.1px] transition-colors';
