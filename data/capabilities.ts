
export interface TagItem {
  label: string;
  color: string;
  textColor?: string;
  rotated?: boolean;
}
 
export interface EmojiItem {
  emoji: string;
  color: string;
}
 
export type CapabilityItem =
  | { kind: 'tag';   data: TagItem }
  | { kind: 'emoji'; data: EmojiItem };
 
// Pill palette, tuned for the cream skills board and the dark site theme.
const INK = { color: '#0e0e10', textColor: '#ffffff' };
const SKY = { color: '#7cb7ff', textColor: '#0e0e10' };
const SAND = { color: '#dcdcd6', textColor: '#0e0e10' };
const SLATE = { color: '#2a2a30', textColor: '#ffffff' };
const WHITE = { color: '#ffffff', textColor: '#0e0e10' };

const tag = (label: string, tone: { color: string; textColor: string }, rotated = false): CapabilityItem => ({
  kind: 'tag',
  data: { label, ...tone, rotated },
});

const CORE_CAPABILITIES: CapabilityItem[] = [
  tag('UI design', SKY),
  tag('Design systems', INK),
  tag('Full-stack', SAND, true),
  tag('Motion & interaction', SLATE),
  tag('Web apps', WHITE),
  tag('Mobile apps', SKY, true),
  tag('System design', INK),
  tag('APIs & backends', SAND),
  tag('Performance', WHITE),
  tag('Accessibility', SLATE),
  tag('AI features', SKY),
  tag('Creative frontend', INK, true),
  tag('SEO', SAND),
  tag('eCommerce', WHITE),
];

const TECH_STACKS: CapabilityItem[] = [
  tag('React', SKY),
  tag('Next.js', INK),
  tag('TypeScript', SLATE),
  tag('Tailwind CSS', WHITE),
  tag('GSAP', SAND, true),
  tag('Node.js', INK),
  tag('React Native', SKY),
  tag('PostgreSQL', SLATE),
  tag('Supabase', WHITE),
  tag('Prisma', SAND),
  tag('Matter.js', SKY, true),
  tag('Vercel', INK),
];

const SERVICES: CapabilityItem[] = [
  tag('Design to code', SKY),
  tag('MVP build', INK),
  tag('Landing pages', SAND, true),
  tag('UI / UX audit', SLATE),
  tag('Full-stack apps', WHITE),
  tag('Design systems', INK),
  tag('Code review', SKY),
  tag('Freelance', SAND),
  tag('Mentoring', WHITE, true),
];

// Tab config — add new tabs here, everything else is automatic
export const TABS = [
  { label: 'Core capabilities', data: CORE_CAPABILITIES },
  { label: 'Tech stack', data: TECH_STACKS },
  { label: 'Services', data: SERVICES },
];
