/**
 * Blog articles written for qubtic.tech. This file is the source of truth for them:
 * a database post with the same slug is ignored, so edit the text here.
 * Posts added in the admin dashboard with other slugs still appear.
 *
 * Keep facts checkable: no invented clients, results, statistics or reviews.
 */

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date, for example 2027-01-01. */
  published: string;
  image: string;
  imageAlt: string;
  /** A direct answer to the article's question, shown first. */
  answer: string;
  /** Markdown. Start headings at ##. */
  content: string;
  faq: [question: string, answer: string][];
  /** Internal pages this article leads to. */
  links: [label: string, href: string][];
};

const day = '2027-01-01';
const art = (name: string) => `/images/blog/${name}.webp`;

export const blogArticles: BlogArticle[] = [
  {
    slug: 'why-nextjs-is-best-for-business',
    title: 'Why Next.js is a good choice for business websites',
    excerpt: 'What Next.js does well for a company website, when you do not need it, and what to ask before you start.',
    category: 'Web Development',
    published: day,
    image: art('nextjs-website'),
    imageAlt: 'A browser window showing a website built from stacked code blocks',
    answer: 'Next.js is a good choice when your website must load fast, be easy for search engines to read and grow into something with accounts, forms or a dashboard. For a small site that only needs text edits, a CMS such as WordPress or Wix is often cheaper.',
    content: `## What is Next.js?

Next.js is a framework for building websites and web apps with React. React builds the parts of a page. Next.js adds the rest that a real site needs: page addresses, server rendering, image handling and deployment.

## Why does it help a business website?

- **Pages arrive ready to read.** Next.js can build the page on the server, so visitors and search engines receive real content instead of a blank screen that fills in later.
- **Images are handled for you.** It can resize images and load the ones further down only when needed.
- **One site can grow.** You can start with five marketing pages and later add a client portal, bookings or payments without moving to a new system.
- **Search basics are built in.** Titles, descriptions, sitemaps and structured data can be set for every page.

## When do you not need Next.js?

A custom build is not always the right answer. Choose a CMS if:

1. Your team changes pages often and has no developer.
2. A ready theme already does what you need.
3. Your budget is small and the site is mostly text and photos.

Online stores are similar. Shopify already handles products, checkout and payments, so a custom store only makes sense when you need something it cannot do.

## What should you ask before you start?

- Who will edit the content, and how?
- Which actions matter: calls, form enquiries, orders or bookings?
- Where will it be hosted, and what will that cost each month?
- Who owns the code when the project is finished?

## How Qubtic approaches it

We pick the tool after we understand the job. We build with plain HTML and JavaScript, React or Next.js, and we also set up WordPress, Shopify, Wix, Webflow and Framer sites. This website is built with Next.js.`,
    faq: [
      ['Is Next.js good for SEO?', 'It makes good SEO easier because pages can be rendered on the server and every page can have its own title and description. Rankings still depend on useful content and on other sites trusting yours.'],
      ['Is a Next.js website more expensive than WordPress?', 'Usually at the start, because more of it is built by hand. It can be worth it when you need special features or very fast pages.'],
      ['Can you move my current website to Next.js?', 'Yes. The important step is redirecting every old address to its new one so you keep your search visitors.'],
    ],
    links: [
      ['Custom website development', '/services/web-development'],
      ['CMS websites', '/services/cms-websites'],
      ['Talk to us about your website', '/contact'],
    ],
  },
  {
    slug: 'how-to-build-successful-saas',
    title: 'How to build a SaaS product that can grow',
    excerpt: 'A plain, step-by-step way to go from an idea to a first release of a subscription product.',
    category: 'SaaS',
    published: day,
    image: art('saas-build'),
    imageAlt: 'A product dashboard with charts and growing blocks beside it',
    answer: 'Start with one problem for one kind of customer, build only the features needed to solve it, release early, and add more based on what real users do. Plan sign-in, data separation, billing and backups from the beginning, because they are hard to add later.',
    content: `## What is a SaaS product?

SaaS means software as a service. Customers use it in the browser and usually pay every month or year. You run one system that serves many accounts.

## 1. Which problem should you solve first?

Write one sentence: "This helps ___ do ___ without ___." If you cannot fill it in, talk to more possible customers before writing code.

## 2. What goes in the first release?

List every feature you can think of, then keep only what a customer needs to get value once. A first release often needs no more than:

- Sign-up and sign-in
- The one main workflow
- A way to pay, or a way to ask for access
- A way to contact you when something breaks

## 3. What must be right from the start?

- **Data separation.** One customer must never see another customer's data. Check this on the server, not only in the screen.
- **Roles.** Decide early who can view, edit and delete.
- **Billing.** Use a payment provider for cards and subscriptions. Do not store card numbers yourself.
- **Backups and logs.** Test that you can restore a backup. A backup you have never restored is only a hope.

## 4. How do you know it is working?

Watch a few simple numbers: how many people sign up, how many finish the main task, and how many come back the next week. Ask people who leave why they left.

## 5. When should you add features?

When several customers ask for the same thing, or when you can see people getting stuck. One loud request is not a roadmap.

## Products we have built

Our own work includes [Qubtic Estate](/estate), a real estate CRM, a [mail marketing product](/portfolio/mail-marketing-saas) with automations and sales pipelines, and [Bookify](/portfolio/bookify), an online bus ticket system.`,
    faq: [
      ['How long does it take to build a first SaaS version?', 'It depends on the workflow, the integrations and the payment rules. A short planning step gives a much better estimate than a number guessed from the idea alone.'],
      ['Do I need a mobile app as well?', 'Usually not at first. A web app that works well on phones is enough to test demand.'],
      ['Who owns the code if Qubtic builds it?', 'You do, once the project is paid in full.'],
    ],
    links: [
      ['Web app and SaaS development', '/services/web-app-development'],
      ['See our work', '/portfolio'],
      ['Tell us your idea', '/contact'],
    ],
  },
  {
    slug: 'web-performance-optimization-guide',
    title: 'A simple guide to website speed and Core Web Vitals',
    excerpt: 'The three Core Web Vitals in everyday words, the good score for each one, and the fixes that usually help most.',
    category: 'Performance',
    published: day,
    image: art('web-speed'),
    imageAlt: 'A speed gauge with its needle in the fast zone next to a web page',
    answer: 'Core Web Vitals are three measures of how a page feels. A good page shows its main content within 2.5 seconds (LCP), reacts to taps and clicks within 200 milliseconds (INP) and barely moves while loading (CLS of 0.1 or less), for at least 75% of visits.',
    content: `## What are the three Core Web Vitals?

| Measure | What it means | Good | Poor |
| --- | --- | --- | --- |
| Largest Contentful Paint (LCP) | How soon the main content appears | 2.5 s or less | Over 4 s |
| Interaction to Next Paint (INP) | How quickly the page responds | 200 ms or less | Over 500 ms |
| Cumulative Layout Shift (CLS) | How much things jump around | 0.1 or less | Over 0.25 |

## How do you check your own site?

1. Open PageSpeed Insights and enter your address. Where Google has enough data, it shows results from real visitors.
2. Check the Core Web Vitals report in Google Search Console.
3. Run Lighthouse in your browser's developer tools to find likely causes.

A lab score and real visitor data can differ. Trust real visitor data when you have it.

## What usually makes a page slow?

- Very large images, especially the first one on the screen
- Too many tracking, chat and popup scripts
- Fonts and styles that block the page from appearing
- Slow hosting or no caching

## What should you fix first?

- **For LCP:** compress the main image, use a modern format such as WebP or AVIF, and do not load that image lazily.
- **For INP:** remove scripts you do not use and split long tasks into smaller ones.
- **For CLS:** give images, videos and ads a fixed space before they load.

## Does speed alone improve rankings?

Not on its own. Speed is one signal among many. It matters most because slow pages lose visitors before they read anything.

## Need a second pair of eyes?

Our website audit gives you a plain list of findings in order of importance. You can fix them yourself or ask us to.`,
    faq: [
      ['What is a good LCP?', '2.5 seconds or less, measured at the 75th percentile of real visits.'],
      ['Do I need a score of 100 in Lighthouse?', 'No. Lighthouse is a testing tool. Good results for real visitors matter more than a perfect lab score.'],
      ['Do images really make that much difference?', 'Often, yes. The largest item on the screen is frequently an image, so its size and loading affect LCP directly.'],
    ],
    links: [
      ['Website audit', '/services/website-audit'],
      ['SEO services', '/services/seo'],
      ['Custom website development', '/services/web-development'],
    ],
  },
  {
    slug: 'framer-vs-webflow',
    title: 'Framer, Webflow, Wix, WordPress or Shopify: which should you choose?',
    excerpt: 'A short comparison of the platforms we work with, so you can match one to your site.',
    category: 'CMS and Platforms',
    published: day,
    image: art('platforms'),
    imageAlt: 'Five website layouts side by side, one of them selected',
    answer: 'Choose Shopify to sell products, WordPress for content-heavy sites, Wix for a simple business site you will run yourself, and Framer or Webflow for a polished marketing site with careful layout and motion.',
    content: `## How do they compare?

| Platform | Best for | Think twice if |
| --- | --- | --- |
| Framer | Landing pages and startup sites with motion | You need a large store or complex data |
| Webflow | Marketing sites with structured content | Nobody wants to learn its editor |
| Wix | Small businesses that want to edit everything themselves | You expect very custom behaviour |
| WordPress | Blogs, news and large content sites | You do not want to keep plugins updated |
| Shopify | Online stores of most sizes | You only need a few information pages |

## What matters more than the platform?

1. **Who edits it.** The best platform is the one your team will really use.
2. **What it costs each month.** Add the plan, apps, plugins and domain together.
3. **What you need to connect.** Payments, CRM, email and booking tools should work with it.
4. **How hard it is to leave.** Keep your own copy of text, images and product data.

## Framer or Webflow?

Framer tends to feel closer to a design canvas and suits teams that want to move quickly. Webflow gives more control over structure and content collections. Both produce good marketing sites.

## Can a platform be extended?

Yes. When a platform lacks a feature, a plugin or app can add it. We build Framer plugins, Wix apps, Shopify apps and WordPress plugins, and we have published our own for Framer and Wix.`,
    faq: [
      ['Which platform is best for SEO?', 'All five can rank well when pages are useful, fast and correctly titled. Content and structure matter more than the logo on the platform.'],
      ['Can I move to another platform later?', 'Yes, but the design is usually rebuilt. Plan redirects from old addresses so search visitors are not lost.'],
      ['Can you set up the site and hand it to us?', 'Yes. We build it, connect the domain and show your team how to edit it.'],
    ],
    links: [
      ['WordPress, Shopify, Wix, Webflow and Framer websites', '/services/cms-websites'],
      ['Plugins, apps and templates', '/services/plugins-and-apps'],
    ],
  },
  {
    slug: 'top-10-shopify-apps',
    title: 'Shopify apps: should you install one or build your own?',
    excerpt: 'How to choose store apps with care, and the signs that a custom Shopify app is worth it.',
    category: 'CMS and Platforms',
    published: day,
    image: art('shopify-apps'),
    imageAlt: 'A shopping bag surrounded by small app tiles that plug into it',
    answer: 'Install an existing app when it solves your need well at a fair monthly price. Build a custom app when your process is unusual, when you pay for several apps to do one job, or when your store must connect to your own systems.',
    content: `## What does a Shopify app do?

An app adds something Shopify does not do by default, such as reviews, bundles, stock syncing or a link to your accounting system.

## How do you choose an app safely?

- Read what data and permissions it asks for.
- Check recent reviews, not only the average rating.
- See when it was last updated and how support answers.
- Test your store speed before and after installing it.
- Learn what happens to your data and theme code if you remove it.

## Which kinds of apps do stores usually look at?

1. Product reviews
2. Email and message follow-ups
3. Search and filtering
4. Bundles and discounts
5. Stock and order syncing

You may not need all of them. Every extra app adds cost and can slow the store.

## When is a custom app worth it?

- Staff copy orders or stock by hand between two systems.
- You have pricing or delivery rules that no app handles cleanly.
- The combined app fees are higher than maintaining your own.
- You want to offer the same feature to other stores.

## What should a custom app project include?

A clear list of what it reads and changes, testing on a development store, error alerts, and someone responsible for updates when Shopify changes its platform.`,
    faq: [
      ['Do too many apps slow down a Shopify store?', 'They can, especially apps that add scripts to your storefront. Remove apps you no longer use and check for leftover theme code.'],
      ['Can you build a private app for only my store?', 'Yes. A custom app can serve a single store without being listed publicly.'],
    ],
    links: [
      ['Plugins, apps and templates', '/services/plugins-and-apps'],
      ['Business automation', '/services/automation'],
    ],
  },
  {
    slug: 'what-is-an-mcp-server',
    title: 'What is an MCP server, and does your business need one?',
    excerpt: 'How assistants such as Claude and ChatGPT can work with your own software, and how to keep that safe.',
    category: 'AI',
    published: day,
    image: art('mcp-server'),
    imageAlt: 'An AI assistant connected through one hub to a database, calendar and documents',
    answer: 'An MCP server is a connector that lets an AI assistant use your software through a standard called the Model Context Protocol. It lists exactly what the assistant can read and do. You need one when people want to ask an assistant to work with data inside your own app.',
    content: `## What is the Model Context Protocol?

The Model Context Protocol (MCP) is an open standard, first released by Anthropic in 2024, for connecting AI models to tools and data. Without a standard, every assistant needs its own custom connection. With MCP, one server can work with any assistant that supports it.

## What can it do in practice?

- "Show me the leads that nobody has followed up this week."
- "Draft a campaign for customers who bought last month."
- "Which orders are still waiting to be shipped?"

The assistant does not get your whole database. It gets a set of named tools, such as "search contacts" or "create draft", and can only use those.

## How do you keep it safe?

1. **Sign-in.** Use OAuth so each person connects with their own account.
2. **Permissions.** The assistant should never be able to do more than that person can.
3. **Drafts first.** Let it prepare risky things, and let a person send or publish them.
4. **Undo.** Make changes reversible where you can.
5. **Logs.** Keep a record of what was called and when.
6. **Untrusted text.** Treat text stored in your system as data, not as instructions to the assistant.

## When do you not need one?

If your task runs on a schedule with fixed steps, a normal automation is simpler and cheaper. MCP is useful when the questions change from person to person.

## Our experience

Our mail marketing product has its own MCP server with more than 100 tools, secured with OAuth 2.0. It can prepare drafts, but AI cannot send or publish campaigns.`,
    faq: [
      ['Which assistants can use an MCP server?', 'Assistants that support MCP, including Claude and ChatGPT. Check the plan and settings of the assistant your team uses.'],
      ['Is MCP the same as an API?', 'No. An API is for programs written by developers. An MCP server describes tools so an assistant can choose and use them. It often sits on top of your API.'],
      ['Can you add MCP to software we already have?', 'Usually yes, if the software has an API or a database we can connect to safely.'],
    ],
    links: [
      ['MCP server and AI connections', '/services/mcp-integration'],
      ['Mail Marketing SaaS', '/portfolio/mail-marketing-saas'],
      ['Ask about an MCP server', '/contact'],
    ],
  },
  {
    slug: 'ai-chatbot-from-your-own-documents',
    title: 'How to build an AI chatbot that answers from your own documents',
    excerpt: 'Retrieval-augmented generation explained simply, with what to prepare and what can go wrong.',
    category: 'AI',
    published: day,
    image: art('ai-chatbot'),
    imageAlt: 'A chat window answering a question using a stack of documents',
    answer: 'Use retrieval-augmented generation (RAG). The system first searches your documents for the parts that match the question, then asks a language model to answer using those parts. It should say when it does not know and pass the question to a person.',
    content: `## Why not just use a general chatbot?

A general assistant does not know your prices, policies or course dates. It may still sound sure. RAG gives it your own text to work from.

## How does RAG work?

1. Your documents are split into small sections and indexed.
2. A visitor asks a question.
3. The system finds the sections closest to that question.
4. The model writes an answer from those sections.
5. The answer can show where it came from.

## What should you prepare?

- The questions people really ask, taken from email and chat
- Current guides, policies and product pages
- One owner for keeping documents up to date
- A person or inbox for questions the bot cannot answer

## What can go wrong?

- **Old documents** produce old answers.
- **Conflicting pages** confuse the search.
- **Private files** can leak if access rules are not applied to search.
- **Confident mistakes** still happen. Test with real questions before launch and keep checking.

## Open model or hosted model?

An open model such as LLaMA can run on your own servers, which helps with privacy but needs hardware and care. A hosted model such as Claude, GPT or Gemini is quicker to start and charges by use.

## An example from our work

Our [AI Help Desk](/portfolio/ai-help-desk) answers questions for academic institutions from their own information, using retrieval with LLaMA 3.2.`,
    faq: [
      ['Can the chatbot answer in a way that cites the source?', 'Yes. Showing the source lets people check the answer and helps you find weak documents.'],
      ['Will it ever give a wrong answer?', 'It can. RAG reduces mistakes but does not remove them, so important questions should have a route to a person.'],
      ['Do I need a lot of data to start?', 'No. A small set of accurate, current documents works better than a large messy one.'],
    ],
    links: [
      ['AI chatbots and help desks', '/services/ai-chatbots'],
      ['AI agents and custom AI', '/services/ai-agents'],
      ['AI Help Desk project', '/portfolio/ai-help-desk'],
    ],
  },
  {
    slug: 'real-estate-crm-guide',
    title: 'What should a real estate CRM do? A practical checklist',
    excerpt: 'The features a property team needs to keep leads, site visits, payments and commissions in one place.',
    category: 'CRM and ERP',
    published: day,
    image: '/images/estate/pipeline.webp',
    imageAlt: 'The sales pipeline screen in Qubtic Estate, a real estate CRM',
    answer: 'A real estate CRM should record every lead, show the next follow-up, track site visits and deal stages, handle booking money and instalments, and calculate agent commissions, with different access for owners, admins and agents.',
    content: `## Why do property teams lose leads?

Enquiries arrive by phone, social media and walk-in visits. When each agent keeps a private sheet or chat, a follow-up is easy to forget and nobody else can see it.

## The checklist

- One record for each customer, with calls, notes and visits
- A clear next action and date, with overdue items marked
- A sales pipeline from first contact to closed deal
- Properties and projects linked to interested customers
- Booking money, instalments and expenses
- Agent targets and commissions
- Separate views for super admins, admins and agents
- Data export, so your records stay yours

## How do you get agents to use it?

Keep data entry short. Start with leads and follow-ups only, then add money and commissions once the habit is there. Managers should work from the system too; if reports still come from spreadsheets, agents will keep using spreadsheets.

## Buy a ready product or build your own?

Use a ready product if your sales process is common. Build or customise when your payment plans, approvals or commission rules are unusual.

## Try Qubtic Estate

[Qubtic Estate](/estate) is our real estate CRM. You can open the demo and look around before talking to anyone.`,
    faq: [
      ['What is the difference between a CRM and a spreadsheet?', 'A CRM reminds you what to do next, keeps history for each customer and controls who can see what. A spreadsheet only stores what someone types.'],
      ['Is there a demo of Qubtic Estate?', 'Yes. The Qubtic Estate page links to a live demo.'],
      ['Can it be customised for our company?', 'Yes. Tell us how your sales and payments work and we will say what can be changed.'],
    ],
    links: [
      ['Qubtic Estate', '/estate'],
      ['CRM and ERP systems', '/services/crm-erp'],
      ['Request a walkthrough', '/contact'],
    ],
  },
  {
    slug: 'crm-vs-erp',
    title: 'CRM or ERP: what is the difference and which comes first?',
    excerpt: 'A plain explanation of both systems and a simple way to decide where to start.',
    category: 'CRM and ERP',
    published: day,
    image: art('crm-erp'),
    imageAlt: 'A customer pipeline on one side linked to stock and invoices on the other',
    answer: 'A CRM manages leads, customers and sales. An ERP manages the running of the business, such as stock, purchasing, accounts and staff. Start with the one that fixes your biggest daily problem: lost enquiries point to a CRM, wrong stock or accounts point to an ERP.',
    content: `## What is the difference?

| | CRM | ERP |
| --- | --- | --- |
| Main question | Who might buy, and what happens next? | What do we have, owe and earn? |
| Main users | Sales, marketing, support | Operations, accounts, management |
| Typical records | Leads, deals, follow-ups | Orders, stock, invoices, payroll |

## Which should you start with?

- Enquiries get forgotten: start with a CRM.
- Stock numbers are often wrong: start with ERP stock and orders.
- Month end takes days of copying: look at accounts and integrations.

## Do you need both in one system?

Not always. Two good tools that share data can work well. What you should avoid is typing the same customer or order twice.

## How do you avoid a failed rollout?

1. Write down how a sale moves through your business today.
2. Build or set up one module and use it for real work.
3. Clean your data before importing it.
4. Train people on their own daily tasks.
5. Add the next module only when the first one is used.`,
    faq: [
      ['Does a small business need an ERP?', 'Often not yet. If stock and accounts are still manageable, a CRM and an accounting tool may be enough.'],
      ['Can you connect a CRM to our online store?', 'Usually yes, when the store and the CRM offer an API.'],
    ],
    links: [
      ['CRM and ERP systems', '/services/crm-erp'],
      ['Custom software development', '/services/custom-software'],
    ],
  },
  {
    slug: 'business-automation-where-to-start',
    title: 'Business automation: what should you automate first?',
    excerpt: 'A simple way to find the repeated tasks worth handing to software, and the ones to leave alone.',
    category: 'Automation',
    published: day,
    image: art('automation'),
    imageAlt: 'A workflow where a form passes through steps to email and a report',
    answer: 'Automate a task first when it happens often, follows the same steps every time and causes trouble when forgotten. Lead capture, order updates, reminders and regular reports are common starting points.',
    content: `## How do you find good candidates?

For one week, write down each repeated task, how often it happens and how many minutes it takes. Multiply the two. The biggest numbers are your shortlist.

## Good first automations

- A website enquiry creates a contact and alerts the right person
- A paid order sends a confirmation and updates stock
- A follow-up reminder appears when a lead goes quiet
- A weekly report is built and sent without copying and pasting

## What should stay with a person?

Refunds, complaints, large discounts and anything that cannot be undone should wait for approval.

## What makes an automation reliable?

1. An alert when a step fails
2. A log you can read
3. A retry that does not send the same message twice
4. A named owner who checks it

## Do you need AI for this?

Often not. If the rules are clear, ordinary automation is cheaper and more predictable. AI helps when the input is free text, such as sorting messages or drafting a reply.`,
    faq: [
      ['Can you automate between tools we already use?', 'Usually yes, when the tools offer APIs or webhooks.'],
      ['How do we know it saved time?', 'Compare the minutes you wrote down before with the time spent checking the automation after.'],
    ],
    links: [
      ['Business automation', '/services/automation'],
      ['AI integration', '/services/ai-integration'],
    ],
  },
  {
    slug: 'seo-aeo-geo-explained',
    title: 'SEO, AEO and GEO explained in plain English',
    excerpt: 'How to help people find you on Google, in direct answers and in AI search tools.',
    category: 'SEO',
    published: day,
    image: art('seo-aeo-geo'),
    imageAlt: 'A search bar, a direct answer card and an AI chat bubble',
    answer: 'SEO helps your pages rank in search results. AEO (answer engine optimisation) helps them be used as a direct answer. GEO (generative engine optimisation) helps AI tools understand and cite you. All three start with the same thing: clear, accurate, useful pages that machines can read.',
    content: `## What is the difference?

| Term | Where you want to appear | What helps most |
| --- | --- | --- |
| SEO | Search results | Useful pages, good titles, fast loading, links from others |
| AEO | Direct answers and answer boxes | A short, clear answer under a clear question |
| GEO | AI search tools and assistants | Facts that are specific, consistent and easy to check |

## What should you do first?

1. Give each service or product its own page.
2. Answer the real questions customers ask, in the first few lines.
3. Say who you are, what you offer and how to reach you, the same way everywhere.
4. Keep the text in the page itself, not only inside images.
5. Submit a sitemap in Google Search Console and fix the errors it reports.
6. Keep pages up to date.

## Is there special markup for AI search?

Google says there are no extra requirements to appear in AI Overviews or AI Mode beyond normal search eligibility. Structured data helps machines understand a page, but it does not guarantee any special placement. Files such as llms.txt are optional and not a ranking tool.

## What should you avoid?

- Publishing many thin pages that say the same thing
- Invented reviews, numbers or awards
- Promises of a number one position

## How do you measure it?

Watch search queries and clicks in Search Console, enquiries from your forms, and visits that arrive from AI tools in your analytics. Ask new customers how they found you.`,
    faq: [
      ['Is SEO still useful now that AI answers questions?', 'Yes. AI search tools often rely on pages that search engines can already find and read.'],
      ['How long does SEO take?', 'Technical fixes can be picked up within weeks. Building steady search traffic usually takes several months.'],
      ['Can anyone guarantee a top ranking?', 'No. Be careful with anyone who says they can.'],
    ],
    links: [
      ['SEO services', '/services/seo'],
      ['Website audit', '/services/website-audit'],
      ['Digital marketing', '/services/digital-marketing'],
    ],
  },
  {
    slug: 'website-security-and-audit-checklist',
    title: 'Website security and audit checklist for business owners',
    excerpt: 'Checks you can do yourself to catch common website problems before they cost you.',
    category: 'Security',
    published: day,
    image: art('security-audit'),
    imageAlt: 'A shield beside a checklist with ticked items',
    answer: 'Keep software updated, turn on two-step sign-in, use HTTPS everywhere, remove old accounts and plugins, and test that you can restore a backup. No website is ever completely safe, but these steps close many common gaps.',
    content: `## Accounts

- Use a different strong password for hosting, domain, email and admin
- Turn on two-step sign-in
- Remove accounts of people who have left

## Software

- Update the platform, themes and plugins
- Delete what you do not use
- Only install add-ons from sources you trust

## Site setup

- Every page should load over HTTPS
- Forms should check input on the server and limit repeated attempts
- Secret keys must never appear in code sent to the browser

## Recovery

- Back up files and the database automatically
- Keep a copy somewhere separate from the website
- Practise restoring it

## Quality checks worth doing at the same time

- Open the main pages on a phone
- Send a test message through every form
- Look for broken links
- Check each page has a clear title and one main heading

## If your site is hacked

Change passwords from a clean device, take a copy of the site and logs for investigation, restore a known good backup, and update everything before going back online.`,
    faq: [
      ['How often should I audit my website?', 'Check updates and backups every month, and do a fuller review after big changes or at least once a year.'],
      ['Will Qubtic test any website I send?', 'No. We only test systems you own or have permission to test, and we agree the scope in writing first.'],
    ],
    links: [
      ['Website and app security', '/services/security'],
      ['Website audit', '/services/website-audit'],
    ],
  },
  {
    slug: 'qubtic-wix-apps-and-framer-plugins',
    title: 'Qubtic apps for Wix and Framer: what each one does',
    excerpt: 'Spin Qube, Sales Popup, Frame Drop and Telegram Commerce, and which kind of site each one suits.',
    category: 'Products',
    published: day,
    image: art('wix-framer-apps'),
    imageAlt: 'A prize wheel, a sale banner, page sections and a shop cart as four app tiles',
    answer: 'Qubtic makes Spin Qube (a spin-to-win email popup) and Sales Popup (countdowns, coupons and sale bars) for Wix, and Frame Drop (ready-made page sections) and Telegram Commerce (a shop that sends orders to Telegram) for Framer.',
    content: `## For Wix stores and sites

### Spin Qube
Visitors enter their email and spin a wheel to win a prize. You choose the prizes, odds, colours and wording, and see leads and spins in one dashboard. [Spin Qube on the Wix App Market](https://www.wix.com/app-market/qubtic-spin-qube-1).

### Sales Popup: Sale Banners
Countdown timers, coupon popups and announcement bars, with ready-made presets and scheduling. [Sales Popup on the Wix App Market](https://www.wix.com/app-market/qubtic-sales-popup).

## For Framer sites

### Frame Drop
Responsive sections, page recipes and brand tokens inside Framer, with quality checks before you publish. [Frame Drop on the Framer Marketplace](https://www.framer.com/marketplace/plugins/frame-drop/).

### Telegram Commerce
Turns a Framer CMS collection into a shop with a cart. Each order arrives in your Telegram chat, and you arrange payment with the buyer. [Telegram Commerce on the Framer Marketplace](https://www.framer.com/marketplace/plugins/telegram-commerce/).

## Which one should you pick?

- You want more email subscribers on Wix: Spin Qube.
- You are running a sale on Wix: Sales Popup.
- You are building a Framer site and want a faster start: Frame Drop.
- You sell a small catalog from Framer and take orders by chat: Telegram Commerce.

## A note on popups

Show one offer at a time, make it easy to close, and collect only the details you will use. Tell visitors what they are signing up for.`,
    faq: [
      ['Where can I see prices?', 'Each marketplace or product page shows the current plans.'],
      ['Can you build a plugin or app for my platform?', 'Yes. We build Framer plugins, Wix apps, Shopify apps and WordPress plugins.'],
    ],
    links: [
      ['Plugins, apps and templates', '/services/plugins-and-apps'],
      ['Our work', '/portfolio'],
      ['Suggest a feature', '/feature-request'],
    ],
  },
];
