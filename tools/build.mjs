// DreamKey Builders — page generator.
// Writes every page of the site from one shared header, footer and closing band, so a change
// to the menu or contact details is made once.  Run:  node tools/build.mjs
// Copy comes from the live dreamkeybuilders.net pages; photographs are Unsplash stand-ins.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://dreamkeybuilders.net';
const PHONE = '623-414-5128', TEL = '+16234145128', EMAIL = 'Sales@dreamkeybuilders.net';
const img = (id, w = 1400, q = 80) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
const ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>';
const KEY = '<svg viewBox="0 0 22 10" aria-hidden="true"><circle cx="5" cy="5" r="4"/><path d="M9 5h12M17 5v4M20 5v3"/></svg>';
const kicker = (text, light = false) => `<p class="kicker${light ? ' kicker--light' : ''}">${KEY}${text}</p>`;

/* ------------------------------------------------------------------ content */
const SERVICES = [
  {
    slug: 'new-home-construction', name: 'New home construction', tag: 'New homes',
    title: 'New Home Construction in Southwest Florida — DreamKey Builders',
    kicker: 'Our signature service', h1: 'New home <em class="brass-text">construction</em>',
    lead: 'Custom, ground-up homes designed and built for how you actually live in Southwest Florida.',
    overview: 'Custom, ground-up new homes designed and built for the Southwest Florida climate and lifestyle.',
    card: 'Custom-built homes designed around your lifestyle, your lot and your budget.',
    photo: 'photo-1676802037786-3697d60497ae', photo2: 'photo-1748063578185-3d68121b11ff',
    alt: 'Timber roof trusses on a new house frame', alt2: 'Modern two-story home glowing at dusk',
    intro: 'A new home is the biggest project most families will ever take on — and it deserves a builder who treats it that way. At DreamKey Builders, new home construction is our flagship service and the heart of what we do. We handle every stage of the build: lot evaluation, floor-plan design, permitting, foundation, framing, roofing, exterior, mechanicals, interior finishes, and the final walkthrough where we hand you the keys. From modern coastal builds along the Gulf to timeless Florida vernacular tucked into established neighborhoods, we tailor each home to the family, the lot, and the climate. You get one accountable team from day one to day done.',
    featuresTitle: 'What goes into <em>every DreamKey home</em>',
    features: [
      ['Designed for the Gulf Coast', "Every DreamKey home is engineered for Florida's realities — hurricane exposure, salt air, humidity, and long, bright summers. We build with impact-rated windows, hurricane-strapped framing, moisture-managed wall assemblies, and roofing systems rated for high-wind zones so your home stands strong for decades."],
      ['Designed around you', 'We start with how you actually live. Open-plan family kitchens, split bedrooms for privacy, dedicated home offices, screened lanais built for entertaining, garages sized for the boat or truck — your floor plan should reflect your life, not a template. We work with your architect or bring in one of ours.'],
      ['One accountable team', "You'll have one project manager and one point of contact from contract to closeout. No juggling subs, no finger-pointing, no surprise change orders. We communicate weekly, share progress photos, and keep the site clean every day of the build."],
      ['Transparent pricing', "We build detailed line-item budgets so you can see exactly where every dollar goes. If something changes during construction, you'll know about it before it happens — never after. Our allowances are realistic, not a bait-and-switch."],
    ],
    included: ['Lot evaluation and site planning', 'Custom floor plan design or plan customization', 'Full permitting and code compliance', 'Foundation, framing, and roofing', 'Impact-rated windows and hurricane hardware', 'Exterior siding, stucco, and trim', 'Interior finishes: cabinetry, tile, flooring, lighting', 'Screened lanais and outdoor living spaces', 'Weekly progress updates and photo documentation', 'Final walkthrough and one-year workmanship warranty'],
  },
  {
    slug: 'roofing', name: 'Roofing', tag: 'Roofing',
    title: 'Roofing Services in Southwest Florida — DreamKey Builders',
    kicker: 'Roofing', h1: 'Roofing built for the <em class="brass-text">Gulf Coast</em>',
    lead: 'Hurricane-rated shingle, metal, and tile roofs installed by a local team you can trust.',
    overview: 'Hurricane-rated shingle, metal, and tile roofing built for Gulf Coast weather.',
    card: "Durable, hurricane-rated roofing built to withstand Florida's toughest storms.",
    photo: 'photo-1614418583513-8e96d9160333', photo2: 'photo-1757356657991-c3fd6e2e812e',
    alt: 'Terracotta barrel roof tiles', alt2: 'Modern home with flat roofs and a pool at dusk',
    intro: "Your roof is your home's first line of defense — and in Southwest Florida, it has to handle everything from summer downpours to hurricane-force winds. DreamKey Builders installs and replaces asphalt shingle, standing-seam metal, and concrete tile roofing systems rated for high-wind zones. Whether you need a full replacement after storm damage, a new roof for a custom build, or a proactive upgrade before hurricane season, we deliver a precise, watertight installation that will protect your home for decades.",
    featuresTitle: 'What goes into <em>a DreamKey roof</em>',
    features: [
      ['Systems built for wind and rain', "We install roof systems engineered for Florida's specific wind uplift and rain intensity — from underlayment and sealed decks to hurricane-rated shingles and metal panels with concealed fasteners."],
      ['Materials we work with', 'Architectural shingles from Owens Corning and GAF, standing-seam metal in dozens of finishes, and concrete or clay tile for a classic Florida look. We help you choose the right system for your home, budget, and neighborhood aesthetic.'],
      ['Precise installation', 'A roof only performs as well as its installation. Our crews follow manufacturer specs to the letter so your warranty stays valid and your roof stays leak-free — day one and year twenty.'],
      ['Insurance-ready documentation', 'For storm-damage replacements, we provide clear photo documentation and detailed scope of work so the process moves smoothly from inspection through final invoice.'],
    ],
    included: ['Full roof replacement', 'New construction roofing', 'Asphalt shingle, metal, and tile', 'Hurricane-rated underlayment and hardware', 'Ventilation and insulation upgrades', 'Storm-damage documentation', 'Manufacturer-backed warranties', 'Free written estimates'],
  },
  {
    slug: 'siding', name: 'Siding', tag: 'Siding',
    title: 'Siding Installation in Southwest Florida — DreamKey Builders',
    kicker: 'Siding', h1: 'Siding that elevates <em class="brass-text">and protects</em>',
    lead: 'Fiber cement, vinyl, and stucco systems designed for beauty, energy efficiency, and Florida-tough durability.',
    overview: 'Fiber cement, vinyl, and stucco siding systems that combine curb appeal with long-term durability.',
    card: 'Beautiful, energy-efficient siding that lifts curb appeal for decades.',
    photo: 'photo-1770756051811-1612ac8bedfa', photo2: 'photo-1706164971309-fb4785fe6ceb',
    alt: 'White board-and-batten siding on a modern home', alt2: 'White modern home with palm trees, lit at night',
    intro: 'Great siding does two jobs at once: it defines the personality of your home and it protects everything behind it. DreamKey Builders installs premium siding systems — including LP SmartSide, James Hardie fiber cement, vinyl, and traditional Florida stucco — that combine curb appeal with real-world performance. We help you pick the right material, style, and color, then we install it with the flashing, moisture barriers, and detail work that make a siding job actually last.',
    featuresTitle: 'What goes into <em>DreamKey siding</em>',
    features: [
      ['Materials we install', 'Fiber cement for a premium painted look with generational durability. LP SmartSide for warm, engineered-wood aesthetics. Vinyl for value and low maintenance. And classic Florida stucco when the architecture calls for it.'],
      ['Why the details matter', "Behind good siding is a properly detailed wall assembly — house wrap, flashing at every penetration, proper trim reveals, and correct fastener schedules. Skip those and even the best product will fail. We don't skip."],
      ['Energy performance', 'Modern siding systems, paired with continuous insulation, meaningfully reduce cooling loads in Southwest Florida. That means a more comfortable house and lower monthly energy bills.'],
      ['Color and design help', "We'll walk you through color palettes, board profiles, and trim options so your finished exterior feels intentional — not off-the-shelf."],
    ],
    included: ['James Hardie and LP SmartSide installation', 'Vinyl siding replacement', 'Traditional Florida stucco', 'House wrap and moisture barriers', 'Custom trim and detail work', 'Color and design consultation', 'Whole-house re-side or partial repair', 'Manufacturer warranties'],
  },
  {
    slug: 'windows', name: 'Windows', tag: 'Windows',
    title: 'Impact Windows in Southwest Florida — DreamKey Builders',
    kicker: 'Windows', h1: 'Impact windows <em class="brass-text">that perform</em>',
    lead: 'Storm-rated, energy-efficient windows from trusted brands like Andersen and Marvin — installed right the first time.',
    overview: 'Energy-efficient, impact-rated windows for storm protection, comfort, and lower utility bills.',
    card: 'Impact-rated windows for storm protection, comfort and lower energy bills.',
    photo: 'photo-1600210492493-0946911123ea', photo2: 'photo-1600607687939-ce8a6c25118c',
    alt: 'Floor-to-ceiling windows in a living room', alt2: 'Bright modern living room with an open kitchen',
    intro: 'New windows can transform how your home looks, feels, and performs. DreamKey Builders installs impact-rated, energy-efficient windows engineered for Florida\'s climate — from full-home replacements to single upgrades in new construction. We install trusted brands like Andersen and Marvin, and we do the boring-but-critical parts right: proper flashing, sealed rough openings, and clean interior trim work so the finished result looks as good inside as it does out.',
    featuresTitle: 'What goes into <em>every window</em>',
    features: [
      ['Storm-rated protection', 'Impact windows shield your home from hurricane-force winds and flying debris without needing shutters. They also deter break-ins and dramatically reduce outside noise.'],
      ['Real energy savings', 'Low-E coatings, insulating gas fills, and thermally broken frames cut heat gain in Florida summers. Most homeowners see a measurable drop in cooling costs the first billing cycle.'],
      ['Installed right', 'The window is only half the job. We flash, shim, insulate, and trim every opening to spec so you get no leaks, no drafts, and clean interior finishes.'],
      ['Style options', 'Single-hung, double-hung, casement, sliding, picture, and custom shapes. Interior finishes and exterior colors to match any home.'],
    ],
    included: ['Impact-rated glass options', 'Andersen and Marvin windows', 'Full-home replacement', 'Custom sizing and shapes', 'Interior trim and finish work', 'Low-E and energy-efficient options', 'Noise reduction', 'Manufacturer warranties'],
  },
  {
    slug: 'decks', name: 'Decks &amp; lanais', tag: 'Decks &amp; lanais',
    title: 'Custom Decks &amp; Outdoor Living in Southwest Florida — DreamKey Builders',
    kicker: 'Decks', h1: 'Outdoor living, <em class="brass-text">Florida style</em>',
    lead: 'Composite and hardwood decks, lanais, and pool-side spaces built for how you actually use your yard.',
    overview: 'Composite and hardwood decks, lanais, and outdoor living spaces built for Florida evenings.',
    card: 'Outdoor decks and lanais crafted for Florida living, entertaining and relaxing.',
    photo: 'photo-1741277031817-146e7ed13f8d', photo2: 'photo-1564013799919-ab600027ffc6',
    alt: 'Wood pool deck with palm trees', alt2: 'Florida home with a veranda, pool and palms',
    intro: 'In Southwest Florida, your outdoor space is a room — often the best room in the house. DreamKey Builders designs and builds custom decks, screened lanais, and pool-side platforms using premium composite decking from Trex and TimberTech alongside traditional hardwood options. We handle the engineering, permitting, and detail work so your finished deck looks intentional, drains properly, and holds up to Florida sun and rain for decades.',
    featuresTitle: 'What goes into <em>every deck</em>',
    features: [
      ['Composite or hardwood', "We'll help you weigh maintenance, longevity, and look. Composite decking from Trex and TimberTech gives you a splinter-free surface with 25+ year warranties. Hardwoods like ipe deliver a timeless look for homeowners who prefer natural material."],
      ['Screened lanais', "A screened lanai extends your living room outdoors and keeps the bugs where they belong. We build to match your home's roofline and architecture — not bolt-on cages that feel like an afterthought."],
      ['Built to code', 'We engineer for wind loads, use proper flashing at the ledger, and install code-compliant railings and stairs. Safe today, safe in twenty years.'],
      ['Design help included', "Multi-level decks, built-in benches, pergolas, planters, integrated lighting — we help you plan a space you'll actually use every week."],
    ],
    included: ['Trex and TimberTech composite decks', 'Hardwood decks (ipe and others)', 'Screened lanais and porches', 'Pool-deck platforms', 'Custom stairs and railings', 'Integrated lighting and benches', 'Wind-load engineering', 'Permit-ready plans'],
  },
];

const TOWNS = [
  {
    slug: 'englewood', name: 'Englewood', photo: 'photo-1670811456186-e73d0ace9454', alt: 'Palm silhouettes reflected in calm water at sunset',
    blurb: 'Coastal charm on Lemon Bay — custom homes and exterior renovations built for salt-air resilience.',
    story: [
      "Englewood sits at the edge of the Gulf, wrapped by Lemon Bay and connected to Manasota Key by a pair of iconic bridges. It's a community defined by water — sunrise fishing charters, sunset paddles on the bay, and beach days at Blind Pass and Englewood Beach. Building here means understanding coastal Florida in a way that only a local team really can. DreamKey Builders has been building and renovating homes across Englewood for years, and we bring that hands-on understanding to every project — from a ground-up custom home on a canal-front lot to a full re-side and re-roof on an established neighborhood ranch.",
      'Coastal Englewood homes face a specific set of environmental pressures: salt air, hurricane-season winds, wind-driven rain, and intense summer sun. We design and build for those realities. Our new-construction homes in Englewood use hurricane-strapped framing, impact-rated windows, corrosion-resistant fasteners, and roofing systems specifically rated for high-wind Gulf Coast zones. On renovation and re-side projects, we upgrade wall assemblies with proper moisture barriers and flashing so the finished exterior actually lasts in the coastal climate — not just looks good the day it\'s installed.',
      "Englewood's neighborhoods are wonderfully varied — from historic Old Englewood Village bungalows near Dearborn Street to newer waterfront builds along the canals and out toward Boca Grande. That variety is part of what makes building here so rewarding. We tailor every home and every renovation to the character of the street, the constraints of the lot, and the way the family actually wants to live. A canal-front build might lean into open sightlines to the water and an oversized screened lanai. An interior lot in an established neighborhood might call for classic Florida vernacular with a metal roof and a deep front porch.",
      'As a locally rooted builder, we know the codes, the inspectors, the suppliers, and the trades in Charlotte and Sarasota counties. That local knowledge translates into smoother permitting, faster inspections, better subcontractors, and fewer surprises. When a homeowner in Englewood asks for a specific product — Trex decking, LP SmartSide, Andersen impact windows, an Owens Corning roof — we can source it and install it correctly, backed by manufacturer warranties.',
      "If you're planning a new home, a full exterior renovation, or a single project like a new roof or a screened lanai in Englewood, we'd love to walk your property, listen to what you're trying to accomplish, and put together a clear, honest estimate. Call DreamKey Builders at 623-414-5128 or email Sales@dreamkeybuilders.net to start the conversation.",
    ],
    services: ['New home construction on Englewood lots', 'Coastal-rated roofing (shingle, metal, tile)', 'Fiber cement and LP SmartSide siding', 'Impact-rated window replacement', 'Screened lanais and Gulf-view decks', 'Full exterior renovations', 'Storm-damage documentation', 'Free written estimates in Englewood'],
  },
  {
    slug: 'port-charlotte', name: 'Port Charlotte', photo: 'photo-1706164971309-fb4785fe6ceb', alt: 'White modern home with palm trees, lit at night',
    blurb: 'Established neighborhoods and new construction across the Peace River communities.',
    story: [
      "Port Charlotte is one of Southwest Florida's most established communities — a network of neighborhoods stretching along the Peace River and out toward Charlotte Harbor, with an incredible mix of waterfront canal homes, established interior streets, and a steady flow of new construction on infill lots. DreamKey Builders works across all of it. Whether you own a canal-front tear-down waiting for the right custom build, an older three-bed ranch that needs a full exterior refresh, or a raw lot ready for a new family home, our team has the local experience to plan the project, permit it correctly, and build it on a schedule you can actually count on.",
      "New home construction is our specialty in Port Charlotte. We build custom homes designed around how our clients actually live — open kitchens and family rooms that flow onto oversized lanais, split floor plans that give parents and kids their own space, dedicated home offices with real acoustic separation, and garages sized for the boat, the truck, and the workshop. Every DreamKey home in Port Charlotte is engineered for the region's hurricane exposure with impact-rated windows, hurricane strapping and clips, and roofing systems designed for high-wind zones.",
      "On renovation projects, Port Charlotte's mid-century housing stock is a great candidate for full exterior updates. Replacing older single-pane windows with modern impact glass alone dramatically improves comfort and cuts monthly energy costs. Pair that with a new fiber cement or LP SmartSide re-side, a fresh architectural shingle or metal roof, and a rebuilt lanai, and a dated ranch becomes a completely different house — often for a fraction of the cost of moving.",
      "Because Charlotte County has its own permitting and inspection rhythms, working with a local builder matters. We know which plans get flagged, which details need extra documentation, and which suppliers can actually deliver on time. That local knowledge shows up on your schedule and your budget. It's also why our clients typically hear about us from a neighbor or a friend — we work hard to make sure every finished project is one we'd send our next customer to go see in person.",
      "If you're weighing a new construction project, a full renovation, or a specific job like a new roof, new siding, or a screened lanai in Port Charlotte, we'd love to help. Call DreamKey Builders at 623-414-5128 or email Sales@dreamkeybuilders.net to schedule a free on-site estimate.",
    ],
    services: ['Custom new home construction', 'Canal-front and waterfront builds', 'Full exterior renovations', 'Impact-rated window replacement', 'Fiber cement and LP SmartSide siding', 'Shingle, metal, and tile roofing', 'Screened lanais and pool decks', 'Free written estimates in Port Charlotte'],
  },
  {
    slug: 'north-port', name: 'North Port', photo: 'photo-1580587771525-78b9dba3b914', alt: 'Modern two-story home with a pool',
    blurb: 'Fast-growing lots and family-focused floor plans across the North Port corridor.',
    story: [
      'North Port is one of the fastest-growing cities in Florida — and for good reason. Affordable lots, great schools, easy access to I-75, and a genuinely family-friendly community feel have drawn thousands of new residents over the last decade. That growth has also made North Port one of the best places in Southwest Florida to build a custom home from the ground up. DreamKey Builders specializes in exactly that: new construction on North Port lots, tailored to your family, your lifestyle, and your budget.',
      "Most of our North Port clients are building their first custom home. That's a big deal, and we treat it like one. We start with a real conversation — how you actually use your kitchen, whether you work from home, how many cars and toys you're storing, whether you're planning for aging parents or adult kids visiting, whether the pool goes in now or later. That conversation drives the floor plan. From there, we take you through material and finish selections at a pace that doesn't overwhelm, with realistic allowances so the final number matches the contract number.",
      "Every DreamKey home in North Port is engineered for Florida's climate: hurricane-rated framing hardware, impact windows, a proper moisture-managed wall assembly, and a roofing system designed for high-wind zones. Inside, we specify insulation packages and HVAC equipment sized for real-world summer heat — because a house that looks great but costs a fortune to cool isn't actually a great house.",
      "We also handle the full permitting process with the City of North Port so you don't have to. From site plan submittal through certificate of occupancy, you'll have one project manager, weekly progress updates, and photo documentation the entire way. When issues come up — because on any real build, something always does — you'll hear about them from us first, along with a proposed fix and a clear cost impact if there is one.",
      "Beyond new construction, we also handle roofing, re-siding, window replacement, and deck and lanai builds for existing North Port homes. If you're considering a project of any size, call DreamKey Builders at 623-414-5128 or email Sales@dreamkeybuilders.net for a free on-site estimate. We'll show up on time, listen carefully, and give you an honest answer.",
    ],
    services: ['Custom new home construction on North Port lots', 'First-time custom home buyer guidance', 'Full permitting through the City of North Port', 'Impact-rated windows and hurricane hardware', 'Shingle, metal, and tile roofing', 'Fiber cement and LP SmartSide siding', 'Screened lanais and composite decks', 'Free written estimates in North Port'],
  },
];

/* ------------------------------------------------------------------ shared parts */
const NAV = [
  ['/services/', 'Services', 'services'],
  ['/#process', 'How we build', 'process'],
  ['/about/', 'About', 'about'],
  ['/service-area/', 'Service area', 'area'],
  ['/contact/', 'Contact', 'contact'],
];

function head({ title, description, url, image, extra = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${SITE}${url}">
  <meta name="theme-color" content="#1f3a2c">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="DreamKey Builders, LLC">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${SITE}${url}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/images/icon-192.png">
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://images.unsplash.com">
  <link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,300..800;1,62..125,300..800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/vendor/lenis.css">
  <link rel="stylesheet" href="/css/site.css">
  <link rel="stylesheet" href="/css/pages.css">
  <script type="importmap">
    { "imports": { "three": "/vendor/three/three.module.js", "three/addons/": "/vendor/three/addons/" } }
  </script>
  <script>document.documentElement.classList.add('js');</script>${extra}
</head>`;
}

function nav(current) {
  const links = NAV.map(([href, label, key]) => `<a href="${href}"${key === current ? ' aria-current="page"' : ''}>${label}</a>`).join('\n        ');
  return `  <header class="nav" data-nav>
    <div class="wrap nav__inner">
      <a class="brand" href="/">
        <img class="brand__logo" src="/images/dreamkey-logo-240.webp" srcset="/images/dreamkey-logo-240.webp 240w, /images/dreamkey-logo-480.webp 480w" sizes="90px" alt="DreamKey Builders, LLC — home" width="240" height="169">
      </a>
      <nav class="nav__links" aria-label="Primary">
        ${links}
      </nav>
      <div class="nav__cta">
        <a class="nav__phone" href="tel:${TEL}">${PHONE}</a>
        <a class="btn btn--sm" href="/contact/">Get an estimate</a>
      </div>
      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span></button>
    </div>
    <div class="menu" id="menu" hidden>
      <nav class="wrap menu__links" aria-label="Mobile">
        <a href="/">Home</a>
        ${NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join('\n        ')}
      </nav>
      <div class="wrap menu__foot">
        <a href="tel:${TEL}">${PHONE}</a>
        <a href="mailto:${EMAIL}">${EMAIL}</a>
      </div>
    </div>
  </header>`;
}

function footer(withCta = true) {
  return `  <footer class="footer"${withCta ? '' : ' style="padding-top:0"'}>${withCta ? `
    <div class="wrap footer__cta">
      <p class="display">Your key is <em>waiting.</em></p>
      <a class="btn btn--green" href="/contact/">Get an estimate ${ARROW}</a>
    </div>` : ''}
    <div class="wrap footer__top">
      <div class="footer__brand">
        <a class="brand" href="/"><img class="brand__logo" src="/images/dreamkey-logo-480.webp" alt="DreamKey Builders, LLC — home" width="480" height="338" loading="lazy"></a>
        <p>Customer first, craftsmanship always.</p>
      </div>
      <div class="footer__col">
        <h3>Services</h3>
        ${SERVICES.map((s) => `<a href="/services/${s.slug}/">${s.name.replace(' &amp; lanais', '')}</a>`).join('')}
      </div>
      <div class="footer__col">
        <h3>Service area</h3>
        ${TOWNS.map((t) => `<a href="/service-area/${t.slug}/">${t.name}, FL</a>`).join('')}
      </div>
      <div class="footer__col">
        <h3>Company</h3>
        <a href="/about/">About us</a><a href="/#process">How we build</a><a href="/contact/">Contact</a><a href="tel:${TEL}">${PHONE}</a><a href="mailto:${EMAIL}">${EMAIL}</a>
      </div>
    </div>
    <div class="wrap footer__bottom">
      <p>© 2026 DreamKey Builders, LLC · Licensed &amp; insured</p>
    </div>
  </footer>`;
}

const scripts = `  <script src="/vendor/gsap.min.js" defer></script>
  <script src="/vendor/ScrollTrigger.min.js" defer></script>
  <script src="/vendor/lenis.min.js" defer></script>
  <script type="module" src="/js/main.js"></script>`;

function page({ url, title, description, image, current, main, beforeNav = '', extraHead = '' }) {
  return `${head({ title, description, url, image, extra: extraHead })}
<body>
  <a class="skip" href="#main">Skip to content</a>
${beforeNav}${nav(current)}

  <main id="main">
${main}
  </main>

${footer(!main.includes('class="cta-band"'))}

${scripts}
</body>
</html>
`;
}

/* ------------------------------------------------------------------ sections */
const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([href, label], i) => (i < items.length - 1 ? `<a href="${href}">${label}</a><span class="sep" aria-hidden="true">/</span>` : `<span aria-current="page">${label}</span>`)).join('')}</nav>`;

// the estimate link carries the page's service or town, so the contact form arrives pre-selected
const FORM_SERVICE = { 'new-home-construction': 'New home construction', roofing: 'Roofing', siding: 'Siding', windows: 'Windows', decks: 'Decks' };
const estimateHref = ({ service, town } = {}) => (service ? `/contact/?service=${encodeURIComponent(service)}` : town ? `/contact/?town=${encodeURIComponent(town)}` : '/contact/');

function phero({ crumbs: c, h1, lead, photo, alt, plate, cta = '/contact/' }) {
  return `    <section class="phero" aria-labelledby="page-title">
      <div class="wrap phero__grid">
        <div>
          ${crumbs(c)}
          <h1 id="page-title">${h1}</h1>
          <p class="lead">${lead}</p>
          <div class="hero__actions">
            <a class="btn" href="${cta}">Get an estimate ${ARROW}</a>
            <a class="btn btn--ghost" href="tel:${TEL}">${PHONE}</a>
          </div>
        </div>
        <div class="dgal__item phero__door" data-door-open>
          <div class="dgal__frame">
            <div class="dgal__photo"><img src="${img(photo, 1100)}" alt="${alt}" width="1100" height="1430" fetchpriority="high"></div>
            <div class="dgal__door" aria-hidden="true"><span class="dgal__plate">${plate}</span><i class="dgal__knob"></i></div>
          </div>
        </div>
      </div>
    </section>`;
}

const ctaBand = () => `    <section class="cta-band" aria-labelledby="cta-title">
      <div class="wrap cta-band__inner">
        <div>
          ${kicker('Start your project')}
          <h2 class="display" id="cta-title">Ready to build your <em>dream home?</em></h2>
          <p class="lead">Speak with our team today for a no-obligation estimate. We build in Englewood, Port Charlotte, North Port and across Southwest Florida.</p>
        </div>
        <div class="hero__actions">
          <a class="btn" href="/contact/">Get an estimate ${ARROW}</a>
          <a class="btn btn--ghost" href="mailto:${EMAIL}">Email us</a>
        </div>
      </div>
    </section>`;

function ktag(s, i, linkLabel = 'Learn more') {
  return `<li class="ktag"><i class="ktag__ring" aria-hidden="true"></i><article class="ktag__card">
            <div class="ktag__photo"><img src="${img(s.photo, 700)}" alt="${s.alt}" loading="lazy"></div>
            <span class="ktag__no">${String(i + 1).padStart(2, '0')}</span><h3 class="h3">${s.name}</h3>
            <p>${s.card}</p>
            <a class="link" href="/services/${s.slug}/">${linkLabel} <span aria-hidden="true">→</span></a>
          </article></li>`;
}

function rack({ light = false, kick, title, lead, items, four = false }) {
  return `    <section class="services${light ? ' services--light' : ''}" aria-labelledby="rack-title">
      <div class="wrap services__head">
        <div>
          ${kicker(kick, !light)}
          <h2 class="display" id="rack-title">${title}</h2>
        </div>
        <p class="lead${light ? '' : ' lead--light'}">${lead}</p>
      </div>
      <div class="rack">
        <div class="rack__rail" aria-hidden="true"></div>
        <ul class="wrap ktags${four ? ' ktags--4' : ''}">
          ${items}
        </ul>
      </div>
    </section>`;
}

const checklist = (items, one = false) => `<ul class="checklist${one ? ' checklist--one' : ''}">${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;

const estimateSection = (heading = 'Ready to build your <em class="brass-text">dream home?</em>') => `    <section class="estimate" id="estimate" aria-labelledby="estimate-title">
      <div class="estimate__side">
        <div>
          ${kicker('Get an estimate', true)}
          <h2 class="display" id="estimate-title">${heading}</h2>
          <p class="lead">Tell us about your project and a member of our team will be in touch within one business day.</p>
        </div>
        <div class="contact-lines">
          <a class="contact-line" href="tel:${TEL}">${PHONE}<span>Call</span></a>
          <a class="contact-line" href="mailto:${EMAIL}">${EMAIL}<span>Email</span></a>
        </div>
        <img class="watermark" src="/images/emblem.webp" alt="" width="160" height="160" loading="lazy">
      </div>
      <form class="form" id="estimate-form" novalidate>
        <div class="form__row">
          <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" type="text" autocomplete="name" required><p class="field__error" id="e-name" hidden>Please add your name.</p></div>
          <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required><p class="field__error" id="e-phone" hidden>Please add a phone number we can call.</p></div>
        </div>
        <div class="field"><label for="f-email">Email <span class="opt">(optional)</span></label><input id="f-email" name="email" type="email" autocomplete="email"><p class="field__error" id="e-email" hidden>That email address doesn't look right.</p></div>
        <div class="form__row">
          <div class="field"><label for="f-service">Project</label><select id="f-service" name="service"><option>New home construction</option><option>Roofing</option><option>Siding</option><option>Windows</option><option>Decks</option><option>Not sure yet</option></select></div>
          <div class="field"><label for="f-town">Town</label><select id="f-town" name="town"><option>Englewood</option><option>Port Charlotte</option><option>North Port</option><option>Elsewhere in Southwest Florida</option></select></div>
        </div>
        <div class="field"><label for="f-msg">Tell us about your project <span class="opt">(optional)</span></label><textarea id="f-msg" name="message" rows="4"></textarea></div>
        <button class="btn btn--wide" type="submit">Request my estimate ${ARROW}</button>
        <p class="form__note" id="form-status" role="status">Opens your email app with your details filled in, ready to send to our team.</p>
      </form>
    </section>`;

/* ------------------------------------------------------------------ pages */
const pages = [];

// Home: the hand-built main lives in tools/src/home-main.html
const homeMain = fs.readFileSync(path.join(ROOT, 'tools/src/home-main.html'), 'utf8').replace(/^\s*<main id="main">\s*|\s*<\/main>\s*$/g, '');
const ldJson = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'GeneralContractor', name: 'DreamKey Builders, LLC', url: SITE,
  telephone: PHONE, email: EMAIL, logo: `${SITE}/images/dreamkey-logo-480.webp`,
  areaServed: TOWNS.map((t) => ({ '@type': 'City', name: `${t.name}, FL` })),
  openingHours: 'Mo-Sa 07:00-18:00',
});
pages.push({
  url: '/', file: 'index.html', current: 'home',
  title: 'DreamKey Builders, LLC — Custom Homes in Southwest Florida',
  description: 'Custom home construction, roofing, siding, windows and decks in Englewood, Port Charlotte and North Port. Locally owned, family operated, licensed and insured.',
  image: img('photo-1600210492493-0946911123ea', 1200),
  extraHead: `\n  <script type="application/ld+json">${ldJson}</script>`,
  beforeNav: `  <div class="loader" aria-hidden="true">
    <img class="loader__logo" src="/images/dreamkey-logo-480.webp" alt="" width="480" height="338">
    <p>Unlocking</p>
  </div>

`,
  main: homeMain.split('\n').map((l) => l).join('\n'),
});

// Each service
SERVICES.forEach((s, i) => {
  const others = SERVICES.map((o, k) => [o, k]).filter(([o]) => o !== s);
  pages.push({
    url: `/services/${s.slug}/`, current: 'services', title: s.title, description: s.lead, image: img(s.photo, 1200),
    main: [
      phero({ crumbs: [['/', 'Home'], ['/services/', 'Services'], ['', s.name]], h1: s.h1, lead: s.lead, photo: s.photo, alt: s.alt, plate: String(i + 1).padStart(2, '0'), cta: estimateHref({ service: FORM_SERVICE[s.slug] }) }),
      `    <section class="intro-sec" aria-label="About our ${s.name.toLowerCase()} work">
      <div class="wrap intro-sec__grid">
        <div>${kicker(s.kicker)}</div>
        <div class="intro-sec__big" data-rise><p>${s.intro}</p></div>
      </div>
    </section>`,
      `    <section class="features" aria-labelledby="features-title">
      <div class="wrap">
        <div class="features__head">
          <div>${kicker('The DreamKey way')}<h2 class="display" id="features-title">${s.featuresTitle}</h2></div>
        </div>
        <div class="fgrid">
          ${s.features.map(([t, d], k) => `<article class="fcard"><span class="fcard__no">${String(k + 1).padStart(2, '0')}</span><h3 class="h3">${t}</h3><p>${d}</p></article>`).join('\n          ')}
        </div>
      </div>
    </section>`,
      `    <section class="included" aria-labelledby="included-title">
      <div class="wrap included__grid">
        <div>
          ${kicker(s.name, true)}
          <h2 class="display" id="included-title">What's <em class="brass-text">included</em></h2>
          ${checklist(s.included)}
          <div class="hero__actions"><a class="btn" href="${estimateHref({ service: FORM_SERVICE[s.slug] })}">Get an estimate ${ARROW}</a></div>
        </div>
        <div class="included__photo"><img src="${img(s.photo2, 1000)}" alt="${s.alt2}" loading="lazy" data-drift></div>
      </div>
    </section>`,
      rack({ light: true, kick: 'More from DreamKey', title: 'Explore our <em>other services</em>', lead: 'One accountable team for the whole house, or just the part that needs it.', items: others.map(([o, k]) => ktag(o, k)).join('\n          '), four: true }),
      ctaBand(),
    ].join('\n\n'),
  });
});

// Services overview
pages.push({
  url: '/services/', current: 'services', title: 'Our Services — DreamKey Builders, LLC',
  description: 'New home construction, roofing, siding, windows and decks in Southwest Florida. One trusted builder for the entire project.',
  image: img('photo-1564013799919-ab600027ffc6', 1200),
  main: [
    phero({ crumbs: [['/', 'Home'], ['', 'Services']], h1: 'Everything we build, <em class="brass-text">in one place.</em>', lead: 'From ground-up new construction to full exterior renovation — one trusted builder for the entire project.', photo: 'photo-1564013799919-ab600027ffc6', alt: 'Florida home with a veranda, pool and palms', plate: '05' }),
    `    <section class="srows" aria-label="Our services">
      <div class="wrap">
        ${SERVICES.map((s, i) => `<article class="srow">
          <div class="dgal__item srow__media" data-door-open>
            <div class="dgal__frame">
              <div class="dgal__photo"><img src="${img(s.photo, 1000)}" alt="${s.alt}" loading="lazy"></div>
              <div class="dgal__door" aria-hidden="true"><span class="dgal__plate">${String(i + 1).padStart(2, '0')}</span><i class="dgal__knob"></i></div>
            </div>
          </div>
          <div>
            <span class="srow__no">${String(i + 1).padStart(2, '0')} / 05</span>
            <h2>${s.name}</h2>
            <p>${s.overview}</p>
            <a class="btn" href="/services/${s.slug}/">Learn more ${ARROW}</a>
          </div>
        </article>`).join('\n        ')}
      </div>
    </section>`,
    ctaBand(),
  ].join('\n\n'),
});

// Service area overview
pages.push({
  url: '/service-area/', current: 'area', title: 'Service Area — DreamKey Builders in Southwest Florida',
  description: 'DreamKey Builders serves Englewood, Port Charlotte, North Port and the surrounding Southwest Florida communities.',
  image: img('photo-1670811456186-e73d0ace9454', 1200),
  main: [
    phero({ crumbs: [['/', 'Home'], ['', 'Service area']], h1: 'Proudly serving <em class="brass-text">Southwest Florida.</em>', lead: 'Local builders. Local relationships. Local accountability.', photo: 'photo-1670811456186-e73d0ace9454', alt: 'Palm silhouettes reflected in calm water at sunset', plate: 'FL' }),
    `    <section class="services" aria-labelledby="towns-title">
      <div class="wrap services__head">
        <div>${kicker('Where we build', true)}<h2 class="display" id="towns-title">Three communities, <em class="brass-text">one local team</em></h2></div>
        <p class="lead lead--light">We know the codes, the inspectors, the suppliers and the trades in Charlotte and Sarasota counties.</p>
      </div>
      <div class="rack">
        <div class="rack__rail" aria-hidden="true"></div>
        <ul class="wrap ktags tcards">
          ${TOWNS.map((t, i) => `<li class="ktag ktag--town"><i class="ktag__ring" aria-hidden="true"></i><article class="ktag__card">
            <span class="ktag__no">${String(i + 1).padStart(2, '0')} · Service area</span>
            <h3 class="towns__name">${t.name}, FL</h3>
            <p>${t.blurb}</p>
            <a class="btn btn--green btn--sm" href="/service-area/${t.slug}/">Explore ${t.name} ${ARROW}</a>
          </article></li>`).join('\n          ')}
        </ul>
      </div>
    </section>`,
    `    <section class="area" aria-label="Request an estimate by town" style="padding-top:0">
      <div class="towns" style="margin-top:0">
        ${TOWNS.map((t) => `<a href="/service-area/${t.slug}/"><span class="towns__name">${t.name}</span><span class="towns__go"><span>See ${t.name}</span><i aria-hidden="true">→</i></span></a>`).join('\n        ')}
      </div>
      <div class="area__band"><img src="${img('photo-1670811456186-e73d0ace9454', 2200, 78)}" alt="" loading="lazy" data-drift></div>
    </section>`,
    ctaBand(),
  ].join('\n\n'),
});

// Each town
TOWNS.forEach((t, i) => {
  pages.push({
    url: `/service-area/${t.slug}/`, current: 'area', title: `Custom Home Builder in ${t.name}, FL — DreamKey Builders`,
    description: `Locally trusted new construction, roofing, siding, windows, and decks across ${t.name}, FL.`,
    image: img(t.photo, 1200),
    main: [
      phero({ crumbs: [['/', 'Home'], ['/service-area/', 'Service area'], ['', t.name]], h1: `Custom home builder in <em class="brass-text">${t.name}</em>`, lead: `Locally trusted new construction, roofing, siding, windows, and decks across ${t.name}, FL.`, photo: t.photo, alt: t.alt, plate: String(i + 1).padStart(2, '0'), cta: estimateHref({ town: t.name }) }),
      `    <section class="story" aria-labelledby="story-title">
      <div class="wrap story__grid">
        <div class="story__body">
          ${kicker(`${t.name}, FL`)}
          <h2 class="sr-only" id="story-title">Building in ${t.name}</h2>
          ${t.story.map((p) => `<p>${p.replace(PHONE, `<a href="tel:${TEL}">${PHONE}</a>`).replace(EMAIL, `<a href="mailto:${EMAIL}">${EMAIL}</a>`)}</p>`).join('\n          ')}
        </div>
        <aside class="story__aside" aria-labelledby="aside-title">
          <h3 class="h3" id="aside-title">Services we offer in ${t.name}</h3>
          ${checklist(t.services, true)}
          <a class="btn" href="${estimateHref({ town: t.name })}">Get an estimate ${ARROW}</a>
        </aside>
      </div>
    </section>`,
      rack({ kick: `Our services in ${t.name}`, title: `A key for every part <em class="brass-text">of your home</em>`, lead: 'One accountable team for the whole house, or just the part that needs it.', items: SERVICES.map((s, k) => ktag(s, k)).join('\n          ') }),
      ctaBand(),
    ].join('\n\n'),
  });
});

// About
pages.push({
  url: '/about/', current: 'about', title: 'About DreamKey Builders — Southwest Florida Custom Home Builder',
  description: 'DreamKey Builders, LLC is a locally owned, family-focused Southwest Florida builder who treats every home like our own.',
  image: img('photo-1659930087003-2d64e33181f7', 1200),
  main: [
    phero({ crumbs: [['/', 'Home'], ['', 'About us']], h1: 'Locally owned. Family focused. <em class="brass-text">Home obsessed.</em>', lead: 'A Southwest Florida builder who treats every home like our own.', photo: 'photo-1659930087003-2d64e33181f7', alt: 'Hands marking a timber board with a pencil', plate: 'DK' }),
    `    <section class="intro-sec" aria-labelledby="story-title">
      <div class="wrap intro-sec__grid">
        <div>${kicker('Our story')}<h2 class="sr-only" id="story-title">Our story</h2></div>
        <div class="intro-sec__big" data-rise>
          <p>DreamKey Builders, LLC was founded on a simple idea: building a home should feel personal. Not transactional, not template-driven — personal.</p>
          <p>We meet you where you are, listen to how you want to live, and then build a home that reflects it. From new construction on a fresh lot in Englewood, to a full exterior transformation in Port Charlotte, to a custom deck built for Gulf-Coast sunsets in North Port, every project starts with a conversation and ends with a handshake.</p>
          <p>Our team brings decades of combined construction experience — framers, roofers, siding installers, window specialists, and project managers who genuinely enjoy the work. We're licensed, insured, and rooted here in Southwest Florida, which means we understand the codes, the climate, and the character of the communities we serve. Salt air, summer storms, and stucco walls aren't a surprise to us — they're the environment we build for every single day.</p>
        </div>
      </div>
    </section>`,
    `    <section class="pull" aria-label="Why we are called DreamKey">
      <div class="wrap">
        <blockquote>We measure success by how a homeowner feels the day the keys are handed over. That's why our name is <b>DreamKey.</b></blockquote>
        <img src="/images/emblem.webp" alt="" width="160" height="160" loading="lazy">
      </div>
    </section>`,
    `    <section class="why" aria-labelledby="values-title">
      <div class="wrap">
        <div class="why__head">
          <div>${kicker('What we stand for')}<h2 class="display" id="values-title">Three things <em>we never skip</em></h2></div>
          <p class="lead">Every crew, every project, every home.</p>
        </div>
        <div class="dgal">
          ${[
            ['Customer first', 'We communicate proactively, show up when we say we will, and leave your property cleaner than we found it.', 'photo-1564013799919-ab600027ffc6', 'Florida home with a veranda, pool and palms'],
            ['Craftsmanship always', 'We use quality materials from trusted brands and enforce high standards on every crew that touches your home.', 'photo-1659930087003-2d64e33181f7', 'Hands marking a timber board with a pencil'],
            ['Built local', 'We live and work where we build. Our reputation is on the line every time we finish a project.', 'photo-1670811456186-e73d0ace9454', 'Palm silhouettes at sunset on the Gulf Coast'],
          ].map(([t, d, p, a], k) => `<article class="dgal__item" tabindex="0">
            <div class="dgal__frame">
              <div class="dgal__photo"><img src="${img(p, 900)}" alt="${a}" loading="lazy"></div>
              <div class="dgal__door" aria-hidden="true"><span class="dgal__plate">0${k + 1}</span><i class="dgal__knob"></i></div>
            </div>
            <h3 class="h3">${t}</h3>
            <p>${d}</p>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>`,
    homeMain.slice(homeMain.indexOf('<!-- 5 · Reviews -->'), homeMain.indexOf('<!-- 6 · Service area -->')).trimEnd().replace(/^/, '    '),
    ctaBand(),
  ].join('\n\n'),
});

// Contact
pages.push({
  url: '/contact/', current: 'contact', title: 'Contact DreamKey Builders — Get an Estimate in Southwest Florida',
  description: 'Call or email DreamKey Builders for a no-obligation estimate in Englewood, Port Charlotte, North Port and across Southwest Florida.',
  image: img('photo-1748063578185-3d68121b11ff', 1200),
  main: [
    phero({ crumbs: [['/', 'Home'], ['', 'Contact']], h1: 'Let\'s build something <em class="brass-text">great together.</em>', lead: 'Call or email for a no-obligation estimate. A member of our team will be in touch within one business day.', photo: 'photo-1748063578185-3d68121b11ff', alt: 'Modern two-story home glowing at dusk', plate: 'HI' }),
    `    <section class="cinfo" aria-label="Ways to reach us">
      <div class="wrap cinfo__grid">
        <a class="ccard" href="tel:${TEL}"><p class="kicker">Call for estimate</p><b>${PHONE}</b><span>Tap to call from mobile — we answer during business hours.</span></a>
        <a class="ccard" href="mailto:${EMAIL}"><p class="kicker">Email us</p><b>${EMAIL}</b><span>Great for project details, plans, and photos.</span></a>
        <div class="ccard"><p class="kicker">Service area</p><b>Southwest Florida</b><span>Englewood · Port Charlotte · North Port and surrounding communities.</span></div>
        <div class="ccard"><p class="kicker">Hours</p><b>Mon – Sat</b><span>7:00 AM – 6:00 PM · By appointment on Sunday</span></div>
      </div>
    </section>`,
    estimateSection(),
  ].join('\n\n'),
});

/* ------------------------------------------------------------------ write */
for (const p of pages) {
  const file = p.file || path.join(p.url.replace(/^\/|\/$/g, ''), 'index.html');
  const out = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(p));
  console.log('wrote', file);
}
