import { io } from "next/cache";

import { ActiveStreamPanel } from "#components/media/active-stream-panel/active-stream-panel.tsx";
import { query } from "#lib/graphql/client.ts";

import { GET_MEDIA_ITEM_ACTIONS } from "../item-action-toolbar/_queries/get-media-item-actions.query.ts";
import { GET_MEDIA_ITEM_ACTIVE_STREAM } from "./_queries/get-media-item-active-stream.query.ts";

type ItemActiveStreamProps = {
  externalId: string;
  className?: string | undefined;
} & (
  | { mediaType: "movie"; seasonNumber?: never; episodeNumber?: never }
  | { mediaType: "episode"; seasonNumber: number; episodeNumber: number }
);

/**
 * The stream a requested movie or episode is using, and its files. Only users
 * who can choose the stream (with a manual scrape) see it, and only for an item
 * that can be manually scraped: a requested item that has been released.
 */
export async function ItemActiveStream({
  className,
  externalId,
  mediaType,
  seasonNumber,
  episodeNumber,
}: ItemActiveStreamProps) {
  await io();

  const variables =
    mediaType === "movie"
      ? { type: mediaType, tmdbId: externalId }
      : { type: mediaType, tvdbId: externalId, seasonNumber, episodeNumber };

  // Riven offers a manual scrape only to users who can choose the stream, so they're the ones
  // who see it. The toolbar makes the same query, so this is usually answered from the cache.
  const { data: actionsData } = await query({
    query: GET_MEDIA_ITEM_ACTIONS,
    variables,
  });

  const canChooseStream =
    actionsData?.itemRequestByExternalIds?.mediaItem?.availableActions.includes(
      "manual_scrape",
    );

  if (!canChooseStream) {
    return null;
  }

  const { data } = await query({
    query: GET_MEDIA_ITEM_ACTIVE_STREAM,
    variables,
  });

  const mediaItem = data?.itemRequestByExternalIds?.mediaItem;

  if (!mediaItem) {
    return null;
  }

  return (
    <ActiveStreamPanel
      className={className}
      stream={mediaItem.activeStream ?? null}
      files={mediaItem.mediaEntries.map(
        ({ id, originalFilename, fileSize, pluginDisplayName, provider }) => ({
          id,
          originalFilename,
          size: fileSize.size,
          pluginDisplayName,
          provider: provider ?? null,
        }),
      )}
    />
  );
}
