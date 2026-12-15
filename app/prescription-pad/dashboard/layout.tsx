import FontScope from "../FontScope";

// Fonts are scoped to this section only, so the rest of the pad keeps its current look.
export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return <FontScope>{children}</FontScope>;
}
