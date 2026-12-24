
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
 
// Pill palette: the original multi-color set.
const ORANGE = { color: '#f4956a', textColor: '#ffffff' };
const BLUE = { color: '#7b9ec9', textColor: '#ffffff' };
const PINK = { color: '#f06292', textColor: '#ffffff' };
const GREEN = { color: '#2d6a4f', textColor: '#ffffff' };
const GRAY = { color: '#9e9e9e', textColor: '#ffffff' };
const BLACK = { color: '#1a1a1a', textColor: '#ffffff' };
const TS = { color: '#3178c6', textColor: '#ffffff' };
const LIME = { color: '#0ae448', textColor: '#000000' };
const AMBER = { color: '#ffb347', textColor: '#000000' };
const PURPLE = { color: '#c084fc', textColor: '#ffffff' };

const tag = (label: string, tone: { color: string; textColor: string }, rotated = false): CapabilityItem => ({
  kind: 'tag',
  data: { label, ...tone, rotated },
});

const emoji = (e: string, color: string): CapabilityItem => ({ kind: 'emoji', data: { emoji: e, color } });

const CORE_CAPABILITIES: CapabilityItem[] = [
  tag('UI design', PINK),
  tag('Design systems', GREEN),
  emoji('🎯', '#7b9ec9'),
  tag('Full-stack', GRAY, true),
  tag('Motion & interaction', GREEN),
  emoji('🤝', '#f06292'),
  tag('Web apps', ORANGE),
  emoji('⭐', '#f4956a'),
  tag('Mobile apps', PURPLE, true),
  tag('System design', BLUE),
  emoji('👻', '#2d6a4f'),
  tag('APIs & backends', AMBER),
  tag('Performance', GRAY),
  emoji('🎮', '#ffb347'),
  tag('Accessibility', TS),
  tag('AI features', BLUE),
  emoji('🖥️', '#c084fc'),
  tag('Creative frontend', ORANGE, true),
  emoji('🏅', '#7b9ec9'),
  tag('SEO', ORANGE, true),
  emoji('🤖', '#f06292'),
  tag('eCommerce', GREEN),
  emoji('🍑', '#f4956a'),
  emoji('🎨', '#2d6a4f'),
];

const TECH_STACKS: CapabilityItem[] = [
  tag('React', BLUE),
  emoji('⚛️', '#7b9ec9'),
  tag('Next.js', BLACK),
  emoji('🚀', '#f06292'),
  tag('TypeScript', TS),
  tag('Tailwind CSS', PINK),
  emoji('🎨', '#f4956a'),
  tag('GSAP', LIME, true),
  emoji('✨', '#2d6a4f'),
  tag('Node.js', GREEN),
  tag('React Native', ORANGE),
  tag('PostgreSQL', BLUE),
  emoji('🛠️', '#ffb347'),
  tag('Supabase', LIME),
  tag('Prisma', GRAY),
  tag('Matter.js', PURPLE, true),
  tag('Vercel', BLACK),
];

const SERVICES: CapabilityItem[] = [
  tag('Design to code', ORANGE),
  emoji('🎯', '#7b9ec9'),
  tag('MVP build', GRAY),
  emoji('💡', '#f06292'),
  tag('Landing pages', PINK, true),
  emoji('⚡', '#ffb347'),
  tag('UI / UX audit', BLUE),
  emoji('🔍', '#c084fc'),
  tag('Full-stack apps', GREEN),
  tag('Design systems', AMBER),
  tag('Code review', PINK),
  emoji('📦', '#f4956a'),
  tag('Freelance', LIME),
  tag('Mentoring', TS, true),
];

// Tab config — add new tabs here, everything else is automatic
export const TABS = [
  { label: 'Core capabilities', data: CORE_CAPABILITIES },
  { label: 'Tech stack', data: TECH_STACKS },
  { label: 'Services', data: SERVICES },
];
