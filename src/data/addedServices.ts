/**
 * Services that are not (yet) rows in the Supabase `services` table. They are
 * appended to whatever the database returns, and a database row with the same
 * slug takes over, so any of these can later be edited from the admin panel.
 */
import type { ServiceItem } from '@/lib/store';

function service(
  slug: string,
  title: string,
  icon: string,
  shortDescription: string,
  longDescription: string,
  features: string[],
  techStack: string[],
  steps: [discover: string, design: string, build: string, launch: string],
  faq: [question: string, answer: string][],
): ServiceItem {
  return {
    slug,
    title,
    icon,
    shortDescription,
    longDescription,
    features,
    techStack,
    process: ['Discovery', 'Plan', 'Build', 'Launch'].map((name, i) => ({ name, description: steps[i] })),
    faq: faq.map(([question, answer]) => ({ question, answer })),
  };
}

export const addedServices: ServiceItem[] = [
  service(
    'ai-solutions',
    'AI Chatbots & Integrations',
    'Bot',
    'Support chatbots, LLM features and MCP servers that connect AI to your product.',
    'We add AI where it does a specific job: answering customer questions from your own content, drafting text inside your product, or letting assistants such as Claude and ChatGPT work with your data through a Model Context Protocol (MCP) server.\n\nEvery feature gets clear limits, so you know what it can read, what it can change and what still needs a person.',
    ['AI customer support and Q&A assistants', 'OpenAI and Google Gemini integration', 'Retrieval-augmented answers from your content', 'MCP server development', 'AI content generation inside websites and plugins', 'Access controls and human review'],
    ['OpenAI API', 'Gemini API', 'MCP', 'RAG', 'Python', 'FastAPI', 'Node.js'],
    ['Pick the task worth automating and what a good answer looks like.', 'Choose the model, the data it may use and the guardrails.', 'Connect it to your product and test it on real questions.', 'Release it, watch the conversations and tune.'],
    [
      ['Can the assistant answer from our own documents?', 'Yes. We use retrieval so answers are grounded in the content you give it.'],
      ['Can it take actions for users?', 'It can, within the permissions you approve. Risky actions can require confirmation.'],
    ],
  ),
  service(
    'mobile-app-development',
    'Mobile App Development',
    'Smartphone',
    'iOS and Android apps from one React Native codebase.',
    'We build mobile apps with React Native and Expo, so one codebase covers both iOS and Android.\n\nThe app can share accounts, payments and data with your website or SaaS product.',
    ['React Native and Expo apps', 'Sign-in and user accounts', 'API and database integration', 'Maps, GPS and live updates', 'Payments where store rules allow', 'Help with store submission'],
    ['React Native', 'Expo', 'TypeScript', 'Supabase', 'Firebase'],
    ['Define who uses the app and the few things it must do well.', 'Sketch the screens and agree on the flow.', 'Build in small releases you can try on your own phone.', 'Submit to the stores and handle review feedback.'],
    [['Do you build separate iOS and Android apps?', 'One React Native codebase usually serves both, which saves time and cost.']],
  ),
  service(
    'ui-ux-design',
    'UI/UX Design',
    'Figma',
    'Clear, usable interfaces, from wireframe to working components.',
    'We map what your users are trying to do, then design the screens that get them there.\n\nDesigns are handed over as responsive components, so what you approve is what ships.',
    ['User flows and wireframes', 'Interface design in Figma', 'Clickable prototypes', 'Responsive layouts for every screen', 'Component libraries', 'Motion and micro-interactions'],
    ['Figma', 'React', 'Tailwind CSS', 'Framer Motion', 'Lottie'],
    ['Learn your users and where they get stuck today.', 'Wireframe the main flows and test them with you.', 'Design the screens and build the components.', 'Ship, then refine from real use.'],
    [['Can you redesign an existing product?', 'Yes. We start with the screens that cost you the most users or support time.']],
  ),
  service(
    'wix-wordpress',
    'Wix Apps & WordPress Plugins',
    'Puzzle',
    'Custom apps and plugins for Wix and WordPress sites.',
    'When a site needs something its platform does not offer, we build it as a Wix app or a WordPress plugin.\n\nThat covers things like product bundles, preorders, calculators, booking features and AI tools.',
    ['Wix apps and dashboard pages', 'Wix eCommerce extensions', 'WordPress plugin development', 'Booking and calculator features', 'Payment integration', 'Updates and maintenance'],
    ['Wix CLI', 'Wix Design System', 'WordPress', 'PHP', 'React', 'TypeScript'],
    ['Check what the platform already does and what is missing.', 'Plan the settings screen and the visitor experience.', 'Build and test on a staging site.', 'Install or publish, then keep it compatible.'],
    [['Can you publish the app to the marketplace?', 'We prepare and submit it. Approval is decided by the marketplace.']],
  ),
  service(
    'integrations-automation',
    'Payments, APIs & Automation',
    'Workflow',
    'Connect payments, CRMs and third-party tools so work moves on its own.',
    'We connect the services your business already uses: payment gateways, CRMs, email tools, spreadsheets and chat.\n\nThe goal is fewer manual steps and fewer records that disagree.',
    ['Stripe, Paddle, SSLCommerz and Polar payments', 'Subscriptions and billing', 'Third-party API integrations', 'CRM and email automation', 'E-commerce order and inventory flows', 'OAuth sign-in'],
    ['Stripe', 'Paddle', 'Node.js', 'Laravel', 'OAuth 2.0', 'PostgreSQL'],
    ['List the manual steps and where data gets copied.', 'Design the flow, including what happens when something fails.', 'Build it and test with sandbox accounts.', 'Switch over and monitor.'],
    [['Which payment gateway should we use?', 'It depends on where your business is registered and where customers pay from. We help you choose.']],
  ),
  service(
    'seo',
    'SEO',
    'Search',
    'Technical and on-page work that helps search engines find and understand you.',
    'We fix what stops your pages from being found: slow loading, missing metadata, weak structure and content that does not match what people search for.\n\nNobody can promise a ranking, so we report what changed and how traffic responds.',
    ['Technical SEO audit', 'Page speed and Core Web Vitals', 'Titles, descriptions and structured data', 'Sitemaps and indexing', 'Keyword and content planning', 'Search Console and analytics setup'],
    ['Next.js', 'Google Search Console', 'Google Analytics', 'Schema.org'],
    ['Audit the site and see what you rank for now.', 'Rank the fixes by likely effect.', 'Make the technical and content changes.', 'Track results and adjust.'],
    [['How soon will we see results?', 'Search engines take weeks to months to reflect changes.']],
  ),
  service(
    'marketing-growth',
    'Marketing & Business Growth',
    'Megaphone',
    'Tracking, email and CRM automation that show what brings customers in.',
    'We set up the machinery behind growth: conversion tracking, email campaigns, CRM pipelines and follow-up automation.\n\nYou see which channels bring enquiries and sales, and where people drop off.',
    ['Conversion tracking across ad and analytics platforms', 'Meta Conversions API setup', 'Email marketing and automation', 'CRM and sales pipeline setup', 'Landing pages built to convert', 'E-commerce automation'],
    ['Meta Conversions API', 'Google Analytics', 'Google Tag Manager', 'CRM', 'Shopify'],
    ['Agree on the goal and how it will be measured.', 'Map the path from first visit to sale.', 'Set up tracking, pages and automations.', 'Review the numbers with you and improve.'],
    [['Do you guarantee more sales?', 'No. We make results measurable and improve the steps you can control.']],
  ),
  service(
    'devops-cloud',
    'DevOps & Server Management',
    'Server',
    'Deployment pipelines, Linux servers and hosting looked after.',
    'We set up reliable releases and keep your servers healthy, whether you host on Vercel, a VPS or Coolify.',
    ['CI/CD pipelines', 'Docker deployments', 'Linux server administration', 'Vercel and Coolify hosting', 'Automated tests before release', 'Server migration'],
    ['Docker', 'GitHub Actions', 'Coolify', 'Vercel', 'Linux', 'Playwright'],
    ['Review how you release today and what has broken.', 'Plan the pipeline, environments and rollback.', 'Automate builds, tests and deployment.', 'Hand over with notes, or keep managing it.'],
    [['Can you move us off our current host?', 'Yes. We plan the switch to keep downtime short.']],
  ),
];
