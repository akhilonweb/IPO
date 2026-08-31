export type Sector = 'Fintech' | 'Consumer' | 'SaaS' | 'D2C';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface IPO {
  slug: string;
  name: string;
  sector: Sector;
  hook: string;
  readMinutes: number;
  /** ISO date used for sorting + display */
  date: string;
  headline: string;
  standfirst: string;
  coverFrom: string;
  coverTo: string;
  pullQuote: string;
  sections: ArticleSection[];
}

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase();

export { dateLabel };

export const IPOS: IPO[] = [
  {
    slug: 'ledgerly',
    name: 'Ledgerly',
    sector: 'Fintech',
    hook: 'A bookkeeping tool for freelancers that quietly became the back office for 40,000 small firms.',
    readMinutes: 12,
    date: '2026-03-04',
    headline: 'Ledgerly spent six years boring investors before it filed for the biggest fintech IPO of the year',
    standfirst: 'The pitch was never exciting. That might be exactly why it worked.',
    coverFrom: '#e8564f',
    coverTo: '#f7b6a3',
    pullQuote: '"We were profitable in year three and nobody wanted to write about that. Boring doesn\'t trend." — co-founder, on raising a Series B with no growth story to tell.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'Ledgerly began as a spreadsheet template two accountants sold on a forum for freelance designers. There was no venture funding, no launch event — just a Stripe link and a Notion doc explaining double-entry bookkeeping in plain English.',
          'The founders kept their day jobs for the first fourteen months, filling support tickets after hours. By the time they raised a seed round, the product already had paying customers and a waitlist neither of them had marketed for.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'Every competitor was building for accountants. Ledgerly built for the person who becomes an accountant by accident — the freelancer who opens a spreadsheet at midnight before a tax deadline and has no idea what a chart of accounts is.',
          'That framing let them skip the category entirely. They weren\'t "accounting software," they were the thing you used so you never had to think about accounting software.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'Growth stayed slow and profitable until a partnership with a payments processor put Ledgerly in front of 2 million merchants overnight. Revenue tripled in eighteen months without a single billboard.',
          'The company resisted the usual playbook — no enterprise upsell, no sales team until year five. Instead it shipped a dozen small, unglamorous features: automatic mileage tracking, one-click quarterly estimates, a way to split a single invoice across three clients.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'The S-1 shows churn creeping up as freelancers graduate into small businesses and outgrow the product. Whether Ledgerly can hold onto those customers with a heavier tier, without losing the simplicity that built it, is the open question analysts keep circling.',
        ],
      },
    ],
  },
  {
    slug: 'northstake',
    name: 'Northstake',
    sector: 'Fintech',
    hook: 'Built the settlement layer three regional banks now quietly run on top of.',
    readMinutes: 14,
    date: '2026-01-22',
    headline: 'Northstake never wanted a consumer app. It wanted to become plumbing.',
    standfirst: 'Infrastructure companies rarely get IPO headlines. This one might change that.',
    coverFrom: '#1a1a1a',
    coverTo: '#5c6b73',
    pullQuote: '"If you\'ve heard of us, we did something wrong." — Northstake\'s CEO, on the company\'s deliberate lack of a brand.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'Three former exchange engineers started Northstake after watching a regional bank take four days to settle a transfer that should have taken four seconds. The founding thesis was narrow: rebuild settlement rails for mid-sized banks that Big Tech and Big Finance had both decided weren\'t worth the effort.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'Rather than sell a product, Northstake sold a migration — a promise to move a bank off a decades-old core system over a single weekend, with a rollback plan if anything broke. That guarantee, more than any feature, is what got the first three banks to sign.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'Word moved through a small, insular industry faster than any ad campaign could. By the time Northstake had ten bank customers, it had effectively become a category of one — nobody else offered the same weekend-migration guarantee at the same price.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'Concentration risk is real: a handful of banking customers make up the bulk of revenue. A single lost contract would show up immediately in quarterly numbers, and the S-1 says as much in its risk factors.',
        ],
      },
    ],
  },
  {
    slug: 'fernweh',
    name: 'Fernweh',
    sector: 'Consumer',
    hook: 'Turned a niche newsletter about slow travel into a booking platform with a cult following.',
    readMinutes: 9,
    date: '2026-02-11',
    headline: 'Fernweh built a travel company by refusing to add a single algorithm',
    standfirst: 'Every recommendation on the platform is still written by a human. That is, improbably, the entire business.',
    coverFrom: '#c58940',
    coverTo: '#f2d9a8',
    pullQuote: '"We turned down a recommendation engine three times. It would have made us more money and a worse company." — Fernweh, in an internal memo later published as a blog post.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'Fernweh started as a weekly email recommending one place to stay, written by the founder after a year of slow travel through small towns most guidebooks skip. The list of subscribers who wanted to actually book those stays grew faster than the newsletter itself.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'Instead of aggregating every listing on earth, Fernweh capped its catalog and kept every property reviewed by an actual editor. The constraint became the marketing: a Fernweh listing meant something, because so few things made the cut.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'Growth came from an unusually loyal audience willing to pay a premium for curation, plus a licensing deal that let smaller travel publishers plug Fernweh\'s booking layer into their own sites — turning competitors into a distribution channel.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'Curated inventory caps how fast supply can grow. The S-1 is candid that editorial headcount, not engineering, is the company\'s real bottleneck to scale.',
        ],
      },
    ],
  },
  {
    slug: 'loomwell',
    name: 'Loomwell',
    sector: 'Consumer',
    hook: 'A mental-health app that grew almost entirely through workplace benefits packages.',
    readMinutes: 11,
    date: '2025-12-08',
    headline: 'Loomwell skipped the app store and went straight to HR departments',
    standfirst: 'Most consumer apps chase individual downloads. This one chased employee benefits budgets instead.',
    coverFrom: '#4f7d6b',
    coverTo: '#bcd9c9',
    pullQuote: '"HR buyers don\'t churn like consumers do. A benefits contract is a relationship, not a click." — Loomwell\'s head of growth.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'Loomwell\'s founders had both worked in corporate wellness programs and watched employees ignore the resources on offer. Their bet was that the content was fine — the distribution was the problem.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'Rather than compete for consumer attention against a crowded field of meditation apps, Loomwell built a version specifically for benefits administrators to bundle into open enrollment, with reporting dashboards HR teams actually wanted.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'Each employer contract brought thousands of eligible users at once, with renewal cycles that made revenue far more predictable than typical consumer subscription churn.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'Utilization rates — how many eligible employees actually use the app — remain modest. Whether that number needs to rise for renewals to hold is a live debate among the analysts covering the filing.',
        ],
      },
    ],
  },
  {
    slug: 'circuiton',
    name: 'Circuiton',
    sector: 'SaaS',
    hook: 'The internal tool an electronics manufacturer built for itself, then sold to its own suppliers.',
    readMinutes: 13,
    date: '2026-03-19',
    headline: 'Circuiton was never supposed to be a company',
    standfirst: 'It started as a way to stop losing track of parts on a factory floor. Then the suppliers asked for a copy.',
    coverFrom: '#3a5a7a',
    coverTo: '#a9c6de',
    pullQuote: '"Our own supply chain was the first customer, and the toughest critic we ever had." — Circuiton\'s founding engineer.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'A manufacturing engineer built a tracking tool to solve a problem specific to her own factory floor: components sitting in the wrong bin, throwing off inventory counts by thousands of units a month. It worked well enough that suppliers touring the plant asked to license it.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'Because Circuiton was built by people who lived the problem, it shipped without the usual enterprise software bloat. Competitors sold dashboards; Circuiton sold a system that matched how a factory floor actually worked, down to the label printer.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'Adoption spread supplier to supplier along existing manufacturing relationships, a distribution channel no sales team could have manufactured on its own.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'Circuiton is still deeply tied to one industry vertical. The filing lays out an ambitious plan to expand into adjacent manufacturing sectors — one that will test whether the product\'s specificity was a strength or a ceiling.',
        ],
      },
    ],
  },
  {
    slug: 'fieldnote',
    name: 'Fieldnote',
    sector: 'SaaS',
    hook: 'Note-taking software for scientists that turned lab notebooks into a compliance product.',
    readMinutes: 10,
    date: '2026-02-27',
    headline: 'Fieldnote made the electronic lab notebook boring enough to trust',
    standfirst: 'Regulated science runs on paperwork. Fieldnote is betting the paperwork can finally move online.',
    coverFrom: '#7a4f8a',
    coverTo: '#d6bce0',
    pullQuote: '"Every lab we talked to already had a system. Ours just had to be the one auditors didn\'t flag." — Fieldnote\'s co-founder.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'Fieldnote\'s founders were graduate students frustrated by lab notebooks that satisfied no one — too rigid for daily use, too loose to survive an audit. They built a note-taking tool that timestamped and locked entries automatically, without slowing anyone down.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'The product won on compliance, not features. Labs adopted Fieldnote because it made passing an FDA or patent audit dramatically less painful, not because it was a better place to write notes.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'University labs led to biotech labs, and biotech labs led to the compliance teams at larger pharmaceutical companies, each deal larger than the last.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'Sales cycles in regulated industries are long. The S-1\'s growth curve is real but lumpy, and a slow quarter of enterprise deals could look worse than it is.',
        ],
      },
    ],
  },
  {
    slug: 'hearthside',
    name: 'Hearthside',
    sector: 'D2C',
    hook: 'A cookware brand that built a factory instead of a Shopify store.',
    readMinutes: 8,
    date: '2026-01-09',
    headline: 'Hearthside bet that owning the factory would matter more than owning the feed',
    standfirst: 'While competitors spent on ads, Hearthside spent on cast iron.',
    coverFrom: '#8a4a3a',
    coverTo: '#e0b8a8',
    pullQuote: '"Everyone else was optimizing checkout flows. We were optimizing pour spouts." — Hearthside\'s head of product.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'Hearthside\'s founder left a career in industrial design frustrated that most direct-to-consumer cookware brands were relabeling the same overseas factory output. She raised a small round specifically to build a foundry rather than a marketing budget.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'Owning production meant Hearthside could ship design changes competitors couldn\'t copy quickly, and it turned "made in our own factory" into a credible claim rather than a slogan.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'A slow, deliberate product cadence — a handful of releases a year — built anticipation that resembled a sneaker drop more than a kitchenware catalog, with resale prices on early runs holding well above retail.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'Owning a factory is a fixed cost that doesn\'t flex with demand the way a contract manufacturer does. The filing shows margins that are enviable in good quarters and exposed in slow ones.',
        ],
      },
    ],
  },
  {
    slug: 'kindlewear',
    name: 'Kindlewear',
    sector: 'D2C',
    hook: 'Outdoor gear resold and repaired at scale, built on a warranty nobody else would offer.',
    readMinutes: 9,
    date: '2025-11-14',
    headline: 'Kindlewear turned its repair department into its biggest competitive advantage',
    standfirst: 'A lifetime warranty sounds like a cost center. Kindlewear made it the whole pitch.',
    coverFrom: '#5a6b3a',
    coverTo: '#c6d6a8',
    pullQuote: '"We built a repair shop before we built a store. The jacket business came second." — Kindlewear\'s founder.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'Kindlewear began as a repair service for other brands\' outdoor gear, run out of a single workshop. Customers kept asking why the founder didn\'t just make her own jackets, built to be repaired the same way.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'The lifetime warranty — free repairs, forever, no receipt required — became the entire brand story, at a time when most outdoor apparel was moving toward cheaper, harder-to-repair materials.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'Repair centers doubled as retail showrooms, and customers bringing in old gear for a fix became some of the company\'s most reliable in-store sales.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'The warranty promise gets more expensive as the customer base ages and gear needs more frequent repair. The filing includes a reserve for exactly this, and it\'s grown every year since founding.',
        ],
      },
    ],
  },
  {
    slug: 'driftwood',
    name: 'Driftwood',
    sector: 'Consumer',
    hook: 'A furniture rental company that made moving apartments feel like a subscription upgrade.',
    readMinutes: 10,
    date: '2026-03-26',
    headline: 'Driftwood is betting renters would rather subscribe to furniture than own it',
    standfirst: 'For a generation that moves every eighteen months, buying a couch stopped making sense.',
    coverFrom: '#b06a4a',
    coverTo: '#f0d0b8',
    pullQuote: '"Nobody wants to hire movers for a couch they\'re going to sell for a tenth of what they paid." — Driftwood, in its S-1.',
    sections: [
      {
        heading: 'The origin',
        paragraphs: [
          'The founders met while both were re-buying the same starter furniture for the third apartment in three years. Driftwood started as a small local rental service before either of them had a plan to scale it nationally.',
        ],
      },
      {
        heading: 'The wedge',
        paragraphs: [
          'Driftwood priced itself against the true cost of moving furniture, not against buying it outright — a comparison that made subscribing look obviously cheaper the moment a move was on the calendar.',
        ],
      },
      {
        heading: 'Scaling up',
        paragraphs: [
          'Partnerships with apartment leasing platforms put a "furnish this unit" button directly into the rental application flow, turning a marketing expense into someone else\'s checkout page.',
        ],
      },
      {
        heading: "What we'd watch",
        paragraphs: [
          'Furniture depreciates and breaks. The S-1\'s unit economics depend on getting enough rental cycles out of each piece, and warehousing costs have been rising faster than revenue per item.',
        ],
      },
    ],
  },
];

export const SECTORS: Sector[] = ['Fintech', 'Consumer', 'SaaS', 'D2C'];

export function getIpoBySlug(slug: string): IPO | undefined {
  return IPOS.find((ipo) => ipo.slug === slug);
}
