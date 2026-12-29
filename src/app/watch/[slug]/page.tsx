import { notFound } from "next/navigation";
import { getSeriesBySlug, SERIES_CATALOG } from "@/data/series";
import { VerticalDramaPlayer } from "@/components/VerticalDramaPlayer";

export function generateStaticParams() {
  return SERIES_CATALOG.map((series) => ({ slug: series.slug }));
}

export default async function WatchSeriesPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ ep?: string }>;
}) {
  const { slug } = await params;
  const { ep } = await searchParams;
  const series = getSeriesBySlug(slug);

  if (!series) {
    notFound();
  }

  const parsedEp = ep ? Number.parseInt(ep, 10) : 1;
  const initialEpisodeNumber = Number.isNaN(parsedEp) ? 1 : parsedEp;

  return (
    <VerticalDramaPlayer
      series={series}
      initialEpisodeNumber={initialEpisodeNumber}
    />
  );
}
