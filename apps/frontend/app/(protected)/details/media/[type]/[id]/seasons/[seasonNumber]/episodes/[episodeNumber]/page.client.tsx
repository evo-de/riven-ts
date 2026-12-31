import { cn } from "cn";
import { Suspense } from "react";

import { fly } from "#components/_animations/fly.ts";
import { ErrorFallback } from "#components/error-fallback/error-fallback.tsx";

import { ItemActiveStream } from "../../../../_components/item-active-stream/item-active-stream.tsx";
import { ShowChildLayout } from "../../_components/show-child-layout.tsx";
import { EpisodeCast } from "./_components/episode-cast.tsx";
import { EpisodeNavigation } from "./_components/episode-navigation.tsx";
import { EpisodeOverview } from "./_components/episode-overview.tsx";

import type { GetSeasonQuery } from "../../_queries/get-season.query.typegen.ts";

type Episode = NonNullable<
  GetSeasonQuery["tmdbItem"]["season"]
>["episodes"][number];

interface EpisodeDetailsPageProps {
  show: Omit<GetSeasonQuery["tmdbItem"], "season">;
  episode: Episode;
  previousEpisode: Episode | null;
  nextEpisode: Episode | null;
}

/**
 * Episode details route with the episode's state, cast and current stream, and
 * links to the season's previous and next episodes.
 */
export function EpisodeDetailsPage({
  show,
  episode,
  previousEpisode,
  nextEpisode,
}: EpisodeDetailsPageProps) {
  return (
    <ShowChildLayout show={show}>
      <EpisodeOverview show={show} episode={episode} />
      <EpisodeCast
        showId={show.id}
        seasonNumber={episode.seasonNumber}
        episodeNumber={episode.number}
      />
      <Suspense fallback={null}>
        <ErrorFallback
          className="
            mt-8
            md:mt-12
          "
          message="Failed to load the current stream."
        >
          <ItemActiveStream
            className={cn(
              `
                mt-8 max-w-7xl delay-375 animation-duration-400
                md:mt-12
              `,
              fly,
            )}
            externalId={show.id}
            mediaType="episode"
            seasonNumber={episode.seasonNumber}
            episodeNumber={episode.number}
          />
        </ErrorFallback>
      </Suspense>
      <EpisodeNavigation
        showId={show.id}
        previousEpisode={previousEpisode}
        nextEpisode={nextEpisode}
      />
    </ShowChildLayout>
  );
}
