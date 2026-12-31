import { MediaEntry } from "@repo/util-plugin-sdk/dto/entities";

import { gql } from "@apollo/client";
import { expect } from "vitest";

import { it } from "#__tests__/test-context.ts";
import { mediaItemActionPermissions } from "#graphql/auth/media-item-action-permissions.ts";

import type {
  MediaItemActiveStreamSpecQuery,
  MediaItemActiveStreamSpecQueryVariables,
} from "./active-stream.spec.typegen.ts";
import type { TypedDocumentNode } from "@apollo/client";

const GET_ACTIVE_STREAM: TypedDocumentNode<
  MediaItemActiveStreamSpecQuery,
  MediaItemActiveStreamSpecQueryVariables
> = gql`
  query MediaItemActiveStreamSpec($id: ID!) {
    mediaItemById(id: $id) {
      ... on MediaItem {
        activeStream {
          infoHash
        }
        mediaEntries {
          originalFilename
          pluginDisplayName
          provider
        }
      }
    }
  }
`;

it("shows the active stream and its files to a caller who can choose streams", async ({
  completedMovieContext: { completedMovie },
  em,
  gqlExecuteAs,
  userWith,
}) => {
  const [mediaEntry] = await completedMovie.getMediaEntries();

  expect.assert(mediaEntry);
  expect.assert(completedMovie.activeStream);

  // An installed plugin is shown by its title
  await em.nativeUpdate(
    MediaEntry,
    { id: mediaEntry.id },
    { plugin: "@repo/plugin-tmdb", provider: "torbox" },
  );

  em.clear();

  await expect(
    gqlExecuteAs(
      userWith(mediaItemActionPermissions.manualScrape),
      GET_ACTIVE_STREAM,
      { id: completedMovie.id },
    ),
  ).resolves.toStrictEqual({
    data: {
      mediaItemById: {
        activeStream: { infoHash: completedMovie.activeStream.infoHash },
        mediaEntries: [
          {
            originalFilename: mediaEntry.originalFilename,
            pluginDisplayName: "TMDB",
            provider: "torbox",
          },
        ],
      },
    },
    errors: [],
  });
});

it("hides the active stream from a caller who can't choose streams", async ({
  completedMovieContext: { completedMovie },
  gqlExecuteAs,
  userWithout,
}) => {
  const { errors } = await gqlExecuteAs(
    userWithout(mediaItemActionPermissions.manualScrape),
    GET_ACTIVE_STREAM,
    { id: completedMovie.id },
  );

  expect(errors).toStrictEqual([
    { path: "mediaItemById.activeStream", code: "UNAUTHORIZED" },
  ]);
});
