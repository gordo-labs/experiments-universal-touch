import { PlayGamePage } from "@/components/PlayGamePage";
import { PUZZLE_PHASE_IDS } from "@/game/phases/types";

type PageProps = {
  params: Promise<{ game: string }>;
};

export function generateStaticParams() {
  return PUZZLE_PHASE_IDS.map((_, index) => ({ game: String(index + 1) }));
}

export default async function PlayGameRoute({ params }: PageProps) {
  const { game } = await params;
  const gameNumber = Number.parseInt(game, 10);
  return <PlayGamePage gameNumber={gameNumber} />;
}
