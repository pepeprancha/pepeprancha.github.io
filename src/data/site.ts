// Everything personal about the site lives here. Change it freely.

export const site = {
  name: 'Pedro Aquino',
  initials: 'PA',
  // Put a square photo in src/assets/me.jpg and set this to true.
  hasPhoto: false,

  // Home headline. The last word gets the accent color.
  headline: 'Pedro builds things.',
  intro: 'Student and builder from Brazil.',
  // Short status next to your name. Empty hides it.
  status: 'Building LabCrew',

  location: 'Brazil',
  timeZone: 'America/Sao_Paulo',

  // Tools that scroll on the home page.
  tools: ['Claude', 'TypeScript', 'Next.js', 'Supabase', 'PostgreSQL', 'Python', 'Geant4', 'Astro'],

  // Contact. Leave a field empty to hide it.
  email: 'pedroaquinosilvaz@gmail.com',
  github: 'https://github.com/pepeprancha',
  linkedin: '',
  x: '',

  // Languages that are published. Add 'pt' once the Portuguese texts in
  // src/content/projects/pt and src/content/about/pt.md are written.
  languages: ['en'] as const,
};

export type Lang = 'en' | 'pt';
