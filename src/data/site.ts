export const site = {
  name: 'James Oehring',
  url: 'https://oehring.io',
  email: 'james@oehring.io',
  github: 'https://github.com/jaimzii',
  linkedin: 'https://www.linkedin.com/in/james-oehring',
  tagline: 'I build and run technology operations, and I write about what breaks.',
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefix internal links with the deploy base path (empty in production). */
export const u = (p: string) => (p === '/' ? base || '/' : base + p);
export const preview = import.meta.env.PUBLIC_PREVIEW === '1';

// Link only repos that are public today. The Popular repositories section hides itself when this is empty.
export const proof: { name: string; url: string; line: string; language?: string; color?: string }[] = [
  {
    name: 'oehring-io',
    url: 'https://github.com/jaimzii/oehring-io',
    line: 'Source for this site. Astro, Markdown content, no client JavaScript.',
    language: 'Astro',
    color: '#ff5d01',
  },
];

// Channels shown in the sidebar. An entry with an empty url is not rendered.
export const channels: { id: 'linkedin' | 'github' | 'medium' | 'x'; label: string; url: string }[] = [
  { id: 'linkedin', label: 'LinkedIn', url: site.linkedin },
  { id: 'github', label: 'GitHub', url: site.github },
  { id: 'medium', label: 'Medium', url: 'https://medium.com/@jaimzii' },
  { id: 'x', label: 'X', url: 'https://x.com/jaimzii' },
];
