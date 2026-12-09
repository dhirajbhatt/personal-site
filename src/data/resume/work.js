/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * @property {string} name
 * @property {string} position
 * @property {string} url
 * @property {string|undefined} startDate
 * @property {boolean|undefined} current
 * @property {string|undefined} endDate
 * @property {string|undefined} summary
 * @property {string[]} highlights
 */
const work = [
  {
    name: 'Alakhy',
    position: 'Founder',
    url: 'https://alakhy.com',
    current: true,
    summary:
      'My boutique technology firm covering strategy, architecture, and product development. Founders, CEOs, and boards bring me in for first-principles product and platform direction, agentic AI adoption, setting up India Technology Centres, technical due diligence, and fractional CTO leadership.',
    highlights: [
      'Agentic AI engineering. Helping teams move from AI-assisted coding to agent-supported workflows across specification, code, testing, and release validation, improving speed while keeping quality and human review intact.',
      'Product & platform direction. Working with founders and leaders from first principles to shape roadmaps, shared platforms, and practical unit economics.',
      'Investor & M&A due diligence. Reviewing acquisition targets and technology stacks for architectural soundness, IP value, security posture, and integration risk.',
      'Setting up Technology Centres. Helping global teams establish India engineering centres from the ground up, focusing on local leadership, site economics, and real product ownership.',
    ],
  },
  {
    name: 'KOKO Networks',
    position: 'Chief Architect, Head of Software Engineering, India Head',
    url: 'https://kokonetworks.com',
    startDate: '2021-07-01',
    current: true,
    summary:
      'KOKO built one of Africa\'s largest digitally managed distributed energy networks: over 1.3 million consumers and more than 100 million litres of clean fuel through IoT-enabled distribution points. I led platform technology: the SaaS, IoT, and data systems behind field hardware, customer journeys, payments, logistics, and internal operations.\n\nEngineering, technology operations, and the India site reported to me, and I worked closely with the CEO, leadership team, and investors across product direction, fundraising discussions, commercial partnerships, and multi-country expansion.',
    highlights: [
      'Agentic AI delivery. Moved engineering from AI-assisted coding to agent-supported delivery across feature design, code, test generation, and automated release validation, shortening the path from design to production while keeping quality high.',
      'India site leadership. Built and ran the India centre as a self-sustaining unit, owning site budget, cost-to-serve, hiring, retention, leadership growth, and delivery to global leadership.',
      'Platform & device architecture. Set the multi-country platform roadmap across SaaS, IoT, payments, and logistics, and led next-generation connected device architecture designed from first principles for reliability, repairability, and better unit economics.',
      'Investors & commercial partnerships. Represented technology, product roadmaps, and unit economics during investor raises and commercial partner discussions.',
      'Engineering organisation. Built a multi-pod team across platform, data, mobile, IoT, and quality, with clear system ownership, architecture governance, and disciplined release gates.',
      'Data & decisions. Built a PII-compliant data platform giving operations and leadership self-serve visibility and AI-assisted decision support.',
      'Technology operations & cloud cost. Owned internal systems, access governance, and vendor relationships to production standards, while delivering year-on-year cloud cost reductions with no loss of reliability.',
    ],
  },
  {
    name: 'Rocket Software',
    position: 'Chief Architect, Rocket Center of Excellence, India',
    url: 'https://www.rocketsoftware.com',
    startDate: '2018-06-01',
    endDate: '2021-07-01',
    summary:
      'Served as Chief Architect and engineering leader within the India Center of Excellence, bringing together product roadmap, platform consistency, and engineering execution across enterprise-scale BI (QMF) and core platform components.',
    highlights: [
      'Common platform foundation. Defined and governed a shared platform foundation across product suites, standardising runtimes, language versions, build systems, and open-source dependencies to improve security, licensing compliance, and maintainability.',
      'Product roadmap & alignment. Owned architecture and roadmap direction for the QMF BI product line, working across distributed engineering, product management, and enterprise customers.',
      'CoE ownership & IP. Strengthened the India centre\'s technical ownership, encouraging reusable platform components, patentable engineering work, and steady, predictable delivery.',
    ],
  },
  {
    name: 'SevOne',
    position: 'India Head and Director of Engineering',
    url: 'https://www.sevone.com',
    startDate: '2015-05-01',
    endDate: '2018-05-01',
    summary:
      'Established and scaled SevOne\'s India development centre from scratch, leading hiring, team formation, core product engineering, security certifications, and customer-facing technical work.',
    highlights: [
      '0-to-1 centre build. Set up the India engineering centre from the ground up, covering hiring, local leadership, operational setup, and delivery across core network-monitoring products.',
      'Security & compliance certifications. Helped guide engineering execution through demanding security validations, including Common Criteria certifications and FIPS compliance.',
      'Customer engagements & efficiency. Represented engineering in customer proof-of-values (POVs) with global telecom operators and enterprise partners, while delivering meaningful cost savings through platform and execution improvements.',
    ],
  },
  {
    name: 'Symantec',
    position: 'Principal Engineer',
    url: 'https://www.broadcom.com/company/symantec',
    startDate: '2008-01-01',
    endDate: '2011-01-01',
    summary:
      'Worked as a Principal Engineer on enterprise security and mobility platforms, focusing on device management, application security, and platform architecture. Led development of core components for Norton\'s MDM solution across Android and macOS while mentoring teams and supporting enterprise customers.',
    highlights: [
      'Mobile & device security. Led development of core MDM features for Android and macOS, and built application security libraries to detect jailbreak, root access, and unsafe device states before app execution.',
      'Architecture & certifications. Contributed to transitioning the platform toward a microservices design and worked with external labs to clear FIPS 140-2 and Common Criteria certifications.',
      'Customer work & recognition. Supported enterprise RFPs, POCs, client demos, and escalations; received the Symantec Standing Ovation Award (CCS External Data Integrator) and was a Finalist at the Symantec Cyber War Games in Mountain View.',
      'Engineering foundations. Built and scaled lab infrastructure, mentored teams on encryption, digital signing, and PKI, and helped drive test-driven development and high automation coverage.',
    ],
  },
  {
    name: 'IBM Internet Security Systems',
    position: 'Systems Engineer, R&D',
    url: 'https://www.ibm.com/security',
    startDate: '2006-01-01',
    endDate: '2008-01-01',
    summary:
      'Worked in R&D on enterprise security products, owning core components and working closely across product, engineering, and customer teams.',
    highlights: [
      'Component ownership. Served as sole technical owner of SiteProtector within an independent onsite team, responsible for stability and delivery; awarded Bravo: The Best of IBM multiple times for delivery quality, training, and customer POCs.',
      'Documentation & training. Contributed to Business Continuity Plans (BBP) and OPAL process libraries, worked with Product Management on upcoming releases, and led VPN training with CSI, IBM Software Labs, and academic institutions.',
    ],
  },
];

export default work;
