// Source of truth: Public-Profile-Handoff/history-section-spec-2026-12-21.md (v2)
export interface HistoryEntry {
  start: string;
  end: string;
  org: string;     // company name only: white bold
  title: string;   // job title only: blue
  icon: 'flag' | 'briefcase';
  pill?: string;   // optional green pill beside the org name
  proof: string[]; // green check lines; first 2 show collapsed
  domains: string[];
}

export const history: HistoryEntry[] = [
  {
    start: '2025', end: 'Present',
    org: 'Vanyshr', title: 'Founder', icon: 'flag', pill: 'KU EIR Startup Cohort - Techstars_ Founder Catalyst Track',
    proof: [
      'Broker and dark-web exposure scanning, name + zip to exposed data',
      'AI-agent removals with human approval gates and audit trails',
      'Synthetic-data obfuscation so remaining data cannot be trusted',
    ],
    domains: ['sec-ops', 'ai-orchestration', 'product-management'],
  },
  {
    start: '2022', end: 'Present',
    org: 'ringldr / fullstaKC', title: 'Fractional Technology Executive', icon: 'briefcase',
    proof: [
      '75+ client organizations across healthcare, manufacturing, banking, insurtech, small business',
      'Fractional VP of Technology, Regional Hospital: MSP audit, EMR transition prep',
      'Fractional CTO, manufacturing: led recovery and rebuild after ransomware attack',
      'Bloom Early Learning Center: site, consulting, fractional COO/CFO',
    ],
    domains: ['tech-ops', 'sec-ops', 'digital-transformation', 'product-management'],
  },
  {
    start: '2019', end: '2022',
    org: 'Cornerstones of Care', title: 'Director of Technology', icon: 'briefcase',
    proof: [
      'Built the first IT organization: budget, vendors, SLAs, help desk and ticketing in-house',
      'Security program: simulated phishing, awareness training, access management',
      'myAvatar EHR platform direction across clinical, operational, compliance',
      '$150K+ vendor savings, build-vs-buy',
    ],
    domains: ['tech-ops', 'sec-ops', 'healthcare-it'],
  },
  {
    start: '2018', end: '2019',
    org: 'GEHA', title: 'Project Manager / Scrum Master', icon: 'briefcase',
    proof: [
      'Agile-transition training for project managers and the PMO',
      'Cloud migration and program delivery in a regulated payer environment',
    ],
    domains: ['digital-transformation', 'healthcare-it', 'tech-ops'],
  },
  {
    start: '2014', end: '2018',
    org: 'Netsmart', title: 'Project / Program Manager', icon: 'briefcase',
    proof: [
      'Implemented myAvatar and the Netsmart suite across 150+ organizations',
      'EHR implementations, reporting, training, go-live',
    ],
    domains: ['healthcare-it', 'digital-transformation'],
  },
  {
    start: '2014', end: '2015',
    org: 'Netsmart', title: 'Solution Architect', icon: 'briefcase',
    proof: [
      'Solution design across myAvatar, myEvolv, OrderConnect, myHealthPointe, CareConnect',
      'State reporting and regulatory compliance builds',
    ],
    domains: ['healthcare-it', 'digital-transformation'],
  },
  {
    start: '2011', end: '2014',
    org: 'ReDiscover', title: 'Clinical Case Manager / EHR Super User', icon: 'briefcase',
    proof: [
      'Oracle Cerner EMR super-user, staff training, workflow redesign',
      'The end-user seat every later build was designed from',
    ],
    domains: ['healthcare-it'],
  },
];
