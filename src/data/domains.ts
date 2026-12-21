// Source of truth: Public-Profile-Handoff/domains-section-spec-2026-12-21.md
export interface Domain {
  slug: string;
  name: string;
  description: string;
  subdomains: string[]; // max 5
}

export const domains: Domain[] = [
  {
    slug: 'sec-ops',
    name: 'Security Operations',
    description: 'Cybersecurity operations and incident response, including Vanyshr: broker and dark-web exposure, agent removals, SOC tooling.',
    subdomains: ['incident-response', 'soc', 'data-privacy', 'phishing-defense', 'compliance'],
  },
  {
    slug: 'tech-ops',
    name: 'Technology Operations',
    description: 'Technology operations built from zero: IT orgs, budgets, vendors, service delivery. $245K+ in vendor savings.',
    subdomains: ['it-operations', 'vendor-management', 'service-delivery', 'infrastructure', 'budgeting'],
  },
  {
    slug: 'digital-transformation',
    name: 'Digital Transformation',
    description: 'Cloud migration, Agile transformation, PMO build-outs, and systems modernization across regulated organizations.',
    subdomains: ['web-design', 'web-development', 'automation', 'cloud-migration', 'agile-delivery'],
  },
  {
    slug: 'healthcare-it',
    name: 'Healthcare IT',
    description: 'Clinician to vendor to customer: myAvatar and Netsmart implementations across 150+ organizations, EHR strategy, governance.',
    subdomains: ['ehr', 'myavatar', 'interoperability', 'hipaa', 'clinical-workflow'],
  },
  {
    slug: 'ai-orchestration',
    name: 'AI Orchestration',
    description: 'Agents, models, tools, and humans, orchestrated with approval gates and audit trails: multi-agent systems that do real work in production.',
    subdomains: ['multi-agent', 'llm-systems', 'mcp', 'human-in-the-loop', 'evals'],
  },
  {
    slug: 'product-management',
    name: 'Product Management',
    description: 'Products built from zero, not roadmaps inherited: 0-to-1 building, pricing, GTM, and cutting scope until what remains can launch.',
    subdomains: ['0-to-1', 'roadmap', 'gtm', 'pricing', 'discovery'],
  },
];
