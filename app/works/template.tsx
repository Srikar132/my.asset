// A template remounts on every navigation, so moving between Projects and the
// UI showcase plays this entrance. Reduced-motion users skip it.
export default function WorksTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in motion-reduce:animate-none">{children}</div>;
}
