/**
 * The longer introduction shown on each product's page (/portfolio/<slug>).
 * This is starter copy for the owner to refine. `features` and `steps` describe what the
 * product does; `tailor` is work Qubtic offers to do, not something already built in.
 * Keep it checkable: no invented clients, figures, reviews or prices.
 */

type Item = [title: string, text: string];

export type ProductPage = {
  tagline: string;
  intro: string;
  audience: Item[];
  features: Item[];
  steps: Item[];
  /** A short made-up conversation, shown with an "Example" label. */
  example?: [who: 'visitor' | 'product', text: string][];
  tailor: string[];
  faq: Item[];
  cta: { title: string; text: string; button: string };
};

export const productPages: Record<string, ProductPage> = {
  'ai-help-desk': {
    tagline: 'Answers the questions your team is tired of repeating',
    intro: 'AI Help Desk reads your own information and replies in plain language. Students, staff or customers get an answer when they need it, and your team gets time back for the cases that need a person.',
    audience: [
      ['Schools and universities', 'Admissions, registration, exam dates, fees and campus rules.'],
      ['Service businesses', 'Opening hours, how to book, what is included and how to cancel.'],
      ['Online stores', 'Delivery, returns, sizing and payment questions.'],
      ['Internal teams', 'HR policies, IT steps and how-to guides for new staff.'],
    ],
    features: [
      ['Answers from your content', 'It searches your information first, then writes a reply from what it found.'],
      ['Plain chat in the browser', 'People type a question the way they would ask a person. There is nothing to install.'],
      ['Open model inside', 'It runs on LLaMA 3.2, an open model that can be hosted on your own server.'],
      ['Your topics, your words', 'What it knows comes from the material you give it, so updating that material updates the answers.'],
    ],
    steps: [
      ['Share your information', 'Send the guides, notices, policies and common questions you already have.'],
      ['We prepare it', 'The content is split into small parts and indexed so the right part can be found.'],
      ['Test with real questions', 'We try the questions people actually ask and fix weak or missing content.'],
      ['Put it on your site', 'Visitors start asking. You keep the information current.'],
    ],
    example: [
      ['visitor', 'When does registration close?'],
      ['product', 'The academic calendar lists the registration window for each term. Which term are you asking about?'],
      ['visitor', 'The spring term.'],
      ['product', 'Here is the spring registration notice. If you have a special case, the admissions office can help.'],
    ],
    tailor: ['A chat widget in your colours', 'Replies in more than one language', 'Source links under each answer', 'Handover to a person or an email inbox', 'Sign-in for private documents', 'A review screen for past questions'],
    faq: [
      ['Is this the same as a general chatbot?', 'No. A general chatbot answers from what it learned in training. This one looks up your information first.'],
      ['Can it be wrong?', 'Yes, any AI system can. That is why we test it with real questions and recommend a route to a person for important matters.'],
      ['Where does our data go?', 'With an open model it can run on a server you control. We agree the hosting with you before starting.'],
    ],
    cta: { title: 'Want this for your organisation?', text: 'Tell us the questions your team answers every week and we will suggest a first version.', button: 'Ask about AI Help Desk' },
  },
  'mail-marketing-saas': {
    tagline: 'Email, automations and sales in one place',
    intro: 'Bring your contacts, campaigns, follow-ups, deals and store data together, so you can see who to talk to and what to send next.',
    audience: [
      ['Online stores', 'Follow up with buyers using their Shopify or WooCommerce data.'],
      ['B2B sales teams', 'Track companies and deals in a pipeline next to your email.'],
      ['Agencies and consultants', 'Run campaigns and follow-ups without juggling several tools.'],
      ['Growing small businesses', 'Move from spreadsheets to one organised audience.'],
    ],
    features: [
      ['Campaigns and audiences', 'Organise contacts and send the right message to the right group.'],
      ['Visual automation funnels', 'Draw the follow-up once and let it run.'],
      ['Sales pipelines', 'See each B2B deal and its stage.'],
      ['Store syncing', 'Shopify and WooCommerce data arrives where you work.'],
      ['AI assistant connection', 'An MCP server with 100+ tools lets assistants such as Claude and ChatGPT work with your data.'],
      ['Safe by design', 'AI can prepare work, but it cannot send or publish campaigns.'],
    ],
    steps: [
      ['Bring your contacts', 'Import a list or connect your store.'],
      ['Group them', 'Use lists, tags and segments.'],
      ['Send or automate', 'Create a campaign or a follow-up funnel.'],
      ['Follow the results', 'See what happened and move deals forward.'],
    ],
    tailor: ['Moving your data from another tool', 'Custom integrations', 'Email templates in your brand', 'Team training'],
    faq: [
      ['Can it work with our store?', 'It syncs with Shopify and WooCommerce.'],
      ['Will AI send emails on its own?', 'No. Sending and publishing stay with a person.'],
    ],
    cta: { title: 'See if it fits your business', text: 'Tell us how you collect and follow up with leads today.', button: 'Request a walkthrough' },
  },
  'qubtic-estate': {
    tagline: 'Never lose a property lead again',
    intro: 'Qubtic Estate keeps every customer, site visit, sale and commission in one system, with the right view for owners, admins and agents.',
    audience: [
      ['Developers and builders', 'Follow buyers from first enquiry through instalments.'],
      ['Real estate agencies', 'See what each agent is working on.'],
      ['Sales managers', 'Spot overdue follow-ups and track targets.'],
    ],
    features: [
      ['Customer records', 'Calls, visits and notes stay with the customer, not in a private chat.'],
      ['Sales pipeline', 'Overdue follow-ups are marked so they get attention.'],
      ['Money', 'Booking money, instalments and expenses.'],
      ['Commissions', 'Agent targets and commissions in the same place as the sales.'],
      ['Role-based views', 'Super admins, admins and agents each see their own screens.'],
    ],
    steps: [
      ['Add your leads', 'Record who asked, what they want and who is following up.'],
      ['Plan the next step', 'Set the follow-up or site visit.'],
      ['Close the deal', 'Record booking money and instalments.'],
      ['Review the team', 'Check targets, commissions and what is overdue.'],
    ],
    tailor: ['Your own deal stages and rules', 'Importing your current spreadsheets', 'Custom reports', 'Training for your team'],
    faq: [
      ['Can I try it first?', 'Yes. Use the Visit button on this page to open the demo.'],
      ['Can it be changed for our company?', 'Tell us how your sales and payments work and we will say what can be changed.'],
    ],
    cta: { title: 'Bring your sales into one system', text: 'We can walk you through Qubtic Estate using your own sales process.', button: 'Request a walkthrough' },
  },
  bookify: {
    tagline: 'Pick your bus seat online, skip the counter queue',
    intro: 'Bookify lets passengers search intercity trips, choose seats on the real coach layout, pay online and keep an e-ticket. Operators see their trips and sales in one dashboard.',
    audience: [
      ['Bus operators', 'Sell seats online and see each trip filling up.'],
      ['Passengers', 'Compare operators and choose a seat before travelling.'],
      ['Transport startups', 'A starting point for a ticketing service of your own.'],
    ],
    features: [
      ['Seat selection', 'Passengers pick on the real coach layout.'],
      ['Timed seat hold', 'A chosen seat is held while the passenger pays.'],
      ['E-ticket', 'Each ticket has a PNR and a QR code.'],
      ['Operator tools', 'Publish trips and see sales and passenger manifests.'],
    ],
    steps: [
      ['Search', 'Choose where from, where to and the date.'],
      ['Choose', 'Compare operators and pick seats.'],
      ['Pay', 'The seats are held while you finish payment.'],
      ['Travel', 'Show the e-ticket.'],
    ],
    tailor: ['Your payment gateway', 'Your brand and domain', 'Booking for launches, events or other seated services', 'A mobile app'],
    faq: [
      ['Can it be used for something other than buses?', 'The seat and booking idea also suits other seated services. We would need to adapt it.'],
      ['Can we see it working?', 'Yes. Use the Visit button on this page.'],
    ],
    cta: { title: 'Need online booking?', text: 'Tell us what your customers book and how they pay.', button: 'Talk to us about booking' },
  },
  'food-trading-system': {
    tagline: 'See how grocery prices are really moving',
    intro: 'A web platform that records grocery prices, shows trends in charts and collects reports from users.',
    audience: [
      ['Traders and wholesalers', 'Watch price movement before buying or selling.'],
      ['Shoppers', 'Check whether a price is rising or falling.'],
      ['Researchers and local bodies', 'Keep a record of prices over time.'],
    ],
    features: [
      ['Price monitoring', 'Prices are recorded in one place.'],
      ['Trend charts', 'Patterns are easier to see than in a list.'],
      ['User feedback', 'People can report what they see.'],
    ],
    steps: [
      ['Record prices', 'Add the current prices of goods.'],
      ['Build history', 'Each entry adds to the trend.'],
      ['Read the charts', 'Compare and decide.'],
    ],
    tailor: ['Price alerts', 'Several markets or areas', 'Supplier and order records', 'Exports to spreadsheets'],
    faq: [
      ['Can it track other products?', 'The same approach works for other goods with changing prices. We would adapt it to your list.'],
    ],
    cta: { title: 'Want to track your own market?', text: 'Tell us which prices matter to you.', button: 'Talk to us' },
  },
  'frame-drop': {
    tagline: 'Build a Framer page from ready sections',
    intro: 'Frame Drop gives you responsive sections, page recipes and brand tokens inside Framer, with checks before you publish.',
    audience: [
      ['Freelancers', 'Start client sites faster.'],
      ['Founders', 'Put up a landing page without building each block.'],
      ['Agencies', 'Keep colours and type consistent across pages.'],
    ],
    features: [
      ['30+ responsive sections', 'Drop them in and edit the content.'],
      ['Brand token sync', 'Keep your colours and type consistent.'],
      ['Page recipes', 'A starting order for a whole page.'],
      ['Pre-publish checks', 'Catch quality problems before visitors do.'],
    ],
    steps: [
      ['Open it in Framer', 'Add the plugin from the Framer Marketplace.'],
      ['Set your brand', 'Choose your colours and type.'],
      ['Add sections', 'Build the page and replace the content.'],
      ['Check and publish', 'Run the checks, fix what they find and publish.'],
    ],
    tailor: ['Custom sections for your brand', 'A full Framer site built for you', 'Code components'],
    faq: [
      ['Do I need to write code?', 'No. You add and edit sections inside Framer.'],
      ['Where do I get it?', 'From the Framer Marketplace, using the Visit button on this page.'],
    ],
    cta: { title: 'Rather have us build the site?', text: 'We build it in Framer using your brand colours and content.', button: 'Talk to us about Framer' },
  },
  'spin-qube': {
    tagline: 'Turn passing visitors into email subscribers',
    intro: 'Spin Qube shows a spin-to-win popup on your Wix site. Visitors enter their email, spin and win a prize you chose.',
    audience: [
      ['Wix stores', 'Collect emails with a reason to subscribe.'],
      ['Restaurants and salons', 'Offer a small treat for the next visit.'],
      ['Seasonal campaigns', 'Add interest to a sale or launch.'],
    ],
    features: [
      ['Email before the prize', 'You collect the address first.'],
      ['Your odds', 'Decide how often each prize comes up.'],
      ['Your look', 'Change colours and wording.'],
      ['One dashboard', 'See leads and spins together.'],
    ],
    steps: [
      ['Install', 'Add it from the Wix App Market.'],
      ['Set prizes', 'Choose rewards and odds.'],
      ['Style it', 'Match your colours and words.'],
      ['Collect leads', 'Follow up with the people who spun.'],
    ],
    tailor: ['A welcome email follow-up', 'A custom popup for your campaign', 'Connecting leads to your CRM'],
    faq: [
      ['Will a popup annoy visitors?', 'It can if it is hard to close or appears too often. Show one offer at a time and keep it easy to dismiss.'],
    ],
    cta: { title: 'Need something different?', text: 'We build custom Wix apps too.', button: 'Talk to us about Wix' },
  },
  'sales-popup': {
    tagline: 'Make your offer impossible to miss',
    intro: 'Countdown timers, coupon popups and announcement bars for Wix stores, with presets and scheduling.',
    audience: [
      ['Wix stores', 'Announce sales and free delivery.'],
      ['Event and course sellers', 'Show when an offer ends.'],
      ['Busy owners', 'Schedule a campaign once and forget about it.'],
    ],
    features: [
      ['Six widget styles', 'Timers, coupons and bars.'],
      ['14 presets', 'Start from a ready design.'],
      ['Scheduling', 'Start and stop offers automatically.'],
      ['Page choice', 'Show each offer where it makes sense.'],
    ],
    steps: [
      ['Install', 'Add it from the Wix App Market.'],
      ['Pick a preset', 'Edit the words and coupon.'],
      ['Schedule it', 'Set when and where it shows.'],
    ],
    tailor: ['A custom-built widget', 'A landing page for your sale', 'Other Wix app features'],
    faq: [
      ['Should the countdown be real?', 'Yes. Use real end dates. Timers that reset damage trust.'],
    ],
    cta: { title: 'Planning a bigger campaign?', text: 'We can help with the page, the offer and the tracking.', button: 'Talk to us' },
  },
  'telegram-commerce': {
    tagline: 'Sell from Framer, receive orders in Telegram',
    intro: 'Turn a Framer CMS collection into a shop with a cart. Orders arrive in your Telegram chat, with no backend or payment gateway to run.',
    audience: [
      ['Small sellers', 'Take orders where you already chat.'],
      ['Home food and craft businesses', 'A simple catalog without a full store system.'],
      ['Framer designers', 'Add a shop to a client site.'],
    ],
    features: [
      ['7 storefront components', 'The parts needed to list products and take orders.'],
      ['Orders in Telegram', 'Each order lands in your chat.'],
      ['Catalog import', 'Bring products from CSV or XLSX.'],
    ],
    steps: [
      ['Add your products', 'Use a CMS collection or import a file.'],
      ['Place the components', 'Build the shop on your Framer site.'],
      ['Connect Telegram', 'Choose where orders arrive.'],
      ['Confirm orders', 'Reply to the buyer and arrange payment.'],
    ],
    tailor: ['A full shop built for your brand', 'Online payments with a custom build', 'Order tracking in a CRM'],
    faq: [
      ['Does it take card payments?', 'No. You arrange payment with the buyer after the order arrives.'],
    ],
    cta: { title: 'Need a bigger store?', text: 'We also build Shopify and custom online stores.', button: 'Talk to us about your store' },
  },
};
