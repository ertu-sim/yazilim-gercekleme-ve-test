import Game from "@/components/Game";
import { GAMES } from "@/lib/core";

export const dynamicParams = false;
export const generateStaticParams = () => GAMES.map((g) => ({ slug: g.slug }));

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Game key={slug} slug={slug} />;
}
