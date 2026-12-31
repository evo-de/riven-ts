import { Suspense } from "react";

import { ErrorFallback } from "#components/error-fallback/error-fallback.tsx";

import { SingleMediaItem } from "../../_components/single-media-item.tsx";
import { ItemActiveStream } from "./_components/item-active-stream/item-active-stream.tsx";
import { ItemCast } from "./_components/item-cast/item-cast.tsx";
import { ItemMetadata } from "./_components/item-metadata.tsx";
import { ItemRecommendations } from "./_components/item-recommendations/item-recommendations.tsx";
import { ItemSeasons } from "./_components/item-seasons/item-seasons.tsx";
import { SimilarItems } from "./_components/similar-items/similar-items.tsx";

import type { ComponentProps } from "react";

interface MediaDetailsPageProps {
  data: ComponentProps<typeof SingleMediaItem>["indexerData"];
}

/**
 * Movie/show details route with request actions, metadata, seasons, cast,
 * recommendations and similar items.
 */
export function MediaDetailsPage({ data }: MediaDetailsPageProps) {
  return (
    <SingleMediaItem
      indexerData={data}
      slots={{
        seasonList: data.type === "show" && <ItemSeasons id={data.id} />,
        castList: <ItemCast id={data.id} type={data.type} />,
        itemMetadata: (
          <ItemMetadata
            data={data}
            currentStream={
              data.type === "movie" && (
                <Suspense fallback={null}>
                  <ErrorFallback message="Failed to load the current stream.">
                    <ItemActiveStream externalId={data.id} mediaType="movie" />
                  </ErrorFallback>
                </Suspense>
              )
            }
          />
        ),
        itemRecommendations: (
          <ItemRecommendations id={data.id} type={data.type} />
        ),
        similarItems: <SimilarItems id={data.id} type={data.type} />,
      }}
    />
  );
}
