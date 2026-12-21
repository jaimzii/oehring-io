export const site = {
  name: 'James Oehring',
  url: 'https://oehring.io',
  email: 'james@oehring.io',
  github: 'https://github.com/jaimzii',
  linkedin: 'https://www.linkedin.com/in/jamesoehring',
  tagline: 'I build and run technology operations, and I write about what breaks.',
};

// Link only repos that are public today. The Proof section hides itself when this is empty.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefix internal links with the deploy base path (empty in production). */
export const u = (p: string) => (p === '/' ? base || '/' : base + p);
export const preview = import.meta.env.PUBLIC_PREVIEW === '1';

export const proof: { name: string; url: string; line: string }[] = [];
