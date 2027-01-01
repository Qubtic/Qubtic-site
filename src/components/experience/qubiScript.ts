/** What Qubi says about each part of each page. Lines describe what is actually on screen. */
export type Mood = 'wave' | 'point' | 'cheer' | 'think';
export type Step = { el: HTMLElement; text: string; mood: Mood; top: () => number; from?: () => number };

type Line = [selector: string, text: string, mood: Mood];

const home: Line[] = [
  ['.x-hero-section-section-1', "Hi, I'm Qubi! We make websites, SaaS products and AI solutions. Scroll and I'll show you around.", 'wave'],
  ['#what-we-build', 'Here are our three main things. Try the platform buttons and watch the little website change.', 'point'],
  ['.ww-ai', 'This chat is how an assistant can answer your customers. Press Replay to watch it again.', 'think'],
  ['.bs', 'Keep scrolling. A sample website builds itself, step by step.', 'point'],
  ['.x-best-project-section-section-1', 'These are products we have built. Tap one to look closer.', 'cheer'],
  ['.x-services-overview-section-1', 'All our services in five groups. Pick a group and the drawing changes.', 'point'],
  ['.pb-wrap', 'The platforms and tools we work with. They slide as you scroll!', 'cheer'],
  ['.x-latest-insight-section-section-1', 'Our latest articles, if you like to read first.', 'think'],
  ['.hf', 'Common questions. Tap one to open the answer.', 'think'],
  ['.x-ctasection-section-1', "That's the tour. Ready to tell us about your project?", 'cheer'],
];

/** One line for each stage of the scroll-built website on the home page. */
const buildStages: [string, Mood][] = [
  ['Step one, planning. See the dashed boxes? That is the sketch of your pages.', 'think'],
  ['Now the design. Colours, words and pictures drop into place.', 'point'],
  ['Building time! The code slides in behind the page.', 'cheer'],
  ['It is live. The address gets a lock, and here is the phone version.', 'cheer'],
  ['Now people find you. Watch the business climb to the top of the search.', 'point'],
];

const pages: Record<string, Line[]> = {
  '/services': [
    ['main section, .x-services-page-section-1', 'Welcome to our services. Open any service to follow its journey.', 'wave'],
    ['#websites-and-cms', 'Websites: WordPress, Shopify, Wix, Webflow, Framer or custom code.', 'point'],
    ['#apps-and-custom-software', 'Apps and software, built around the way you work.', 'point'],
    ['#ai-and-business-systems', 'My favourite part: chatbots, agents, MCP connections, automation and CRM.', 'cheer'],
    ['#growth', 'SEO, marketing and business development, so people can find you.', 'point'],
    ['#audit-and-security', 'We check your site, then list what to fix first.', 'think'],
  ],
  '/portfolio': [
    ['main h1', 'This is our work. Scroll down to see each project.', 'wave'],
    ['#case-studies', 'Filter by type or technology, then open a card to read about it.', 'point'],
  ],
  '/pricing': [['main h1', 'Here are our packages. The estimator helps you get a rough idea.', 'wave']],
  '/about': [['main h1', 'This page is about who we are and what we have built.', 'wave']],
  '/contact': [['main h1', 'Tell us what you need in a few lines. The team will reply by email.', 'cheer']],
  '/blog': [['main h1', 'Our articles. Pick a topic that interests you.', 'wave']],
};

const pageTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

/** The parts of the current page that Qubi can talk about, in reading order. */
export function readSteps(pathname: string): Step[] {
  const steps: Step[] = [];
  const add = (el: HTMLElement, text: string, mood: Mood, top = () => pageTop(el) - 90) => steps.push({ el, text, mood, top });
  const lines = pathname === '/' ? home : pages[pathname] ?? [];

  for (const [selector, text, mood] of lines) {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) continue;
    if (selector !== '.bs') {
      add(el, text, mood);
      continue;
    }
    buildStages.forEach(([stageText, stageMood], i) => {
      const travel = () => el.offsetHeight - window.innerHeight;
      // "Next" scrolls to the middle of the stage; the line changes when the stage itself does.
      add(el, stageText, stageMood, () => pageTop(el) + travel() * ((i + 0.5) / buildStages.length));
      steps[steps.length - 1].from = () => pageTop(el) + travel() * (i / buildStages.length) + window.innerHeight * 0.45;
    });
  }

  // Every other heading on the page gets a short introduction of its own.
  document.querySelectorAll<HTMLElement>('h1, h2').forEach((heading) => {
    if (heading.closest('footer, [role="dialog"], .x-site-preloader-div-1') || heading.matches('.x-tech-loader-h2-32') || !heading.offsetParent) return;
    const covered = steps.some((step) => step.el === heading || step.el.contains(heading));
    const title = (heading.textContent ?? '').trim().replace(/[.!?]+$/, '');
    if (covered || !title || title.length > 70) return;
    const first = heading.tagName === 'H1';
    add(heading, first ? `Welcome! This page is about ${title}.` : `Next up: ${title}.`, first ? 'wave' : 'point');
  });

  return steps.sort((a, b) => a.top() - b.top());
}

/** The step the visitor is looking at now, or -1 when there is none. */
export function currentStep(steps: Step[]) {
  const line = window.scrollY + window.innerHeight * 0.45;
  let found = steps.length ? 0 : -1;
  steps.forEach((step, i) => {
    if ((step.from ?? step.top)() <= line) found = i;
  });
  // At the very bottom the last step wins, even if it starts low on the screen.
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) found = steps.length - 1;
  return found;
}
