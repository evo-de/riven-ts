import { gql } from "@apollo/client";

import type {
  GetMediaItemActiveStreamQuery,
  GetMediaItemActiveStreamQueryVariables,
} from "./get-media-item-active-stream.query.typegen";
import type { TypedDocumentNode } from "@apollo/client";

export const GET_MEDIA_ITEM_ACTIVE_STREAM: TypedDocumentNode<
  GetMediaItemActiveStreamQuery,
  GetMediaItemActiveStreamQueryVariables
> = gql`
  query GetMediaItemActiveStream(
    $tmdbId: String
    $tvdbId: String
    $type: MediaItemType!
    $episodeNumber: Int
    $seasonNumber: Int
  ) {
    itemRequestByExternalIds(tmdbId: $tmdbId, tvdbId: $tvdbId) {
      id
      mediaItem(
        type: $type
        episodeNumber: $episodeNumber
        seasonNumber: $seasonNumber
      ) {
        ... on MediaItem {
          id
          activeStream {
            infoHash
            parsedData
          }
          mediaEntries {
            id
            originalFilename
            fileSize {
              size
            }
            pluginDisplayName
            provider
          }
        }
      }
    }
  }
`;
