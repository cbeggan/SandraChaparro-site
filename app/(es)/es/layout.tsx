import RootHtml from "@/components/RootHtml";
import { rootMetadata } from "@/lib/rootMeta";

export const metadata = rootMetadata;

// Regenerate pages daily so the years in the copy roll over on their own.
export const revalidate = 86400;

export default function SpanishRootLayout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="es">{children}</RootHtml>;
}
