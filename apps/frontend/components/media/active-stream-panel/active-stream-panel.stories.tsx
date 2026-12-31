import { expect } from "storybook/test";

import preview from "#.storybook/preview.tsx";

import { movieFile, movieStream } from "./active-stream-panel.fixtures.ts";
import { ActiveStreamPanel } from "./active-stream-panel.tsx";

const meta = preview.meta({
  title: "Media / ActiveStreamPanel",
  component: ActiveStreamPanel,
  args: {
    stream: movieStream,
    files: [movieFile],
  },
});

export const Default = meta.story();

Default.test(
  "Shows the stream, what it contains and its file",
  async ({ canvas }) => {
    await expect(
      await canvas.findByRole("heading", { name: "Current Stream" }),
    ).toBeVisible();
    await expect(
      canvas.getByText(/^Spider-Man\.Brand\.New\.Day\.\[2026\]\.2160p/u),
    ).toBeVisible();
    await expect(canvas.getByText("REMUX")).toBeVisible();
    await expect(
      canvas.getByText("eb042f3eeeb5e31e14e45d857426209ec98899c0"),
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { name: "File" }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByText("2.37 GiB · StremThru (torbox)"),
    ).toBeVisible();
  },
);

export const SeveralFiles = meta.story({
  args: {
    files: [
      {
        ...movieFile,
        id: "8b0f6f8e-3c4a-4d55-9a8e-2f1d6c7b5a02",
        originalFilename: "Spider-Man.Brand.New.Day.2026.CD1.mkv",
        size: 1_288_490_189,
      },
      {
        ...movieFile,
        id: "8b0f6f8e-3c4a-4d55-9a8e-2f1d6c7b5a03",
        originalFilename: "Spider-Man.Brand.New.Day.2026.CD2.mkv",
        size: 1_252_609_593,
        provider: null,
      },
    ],
  },
});

SeveralFiles.test("Lists every file", async ({ canvas }) => {
  await expect(
    await canvas.findByRole("heading", { name: "Files" }),
  ).toBeInTheDocument();
  await expect(canvas.getByText("1.2 GiB · StremThru (torbox)")).toBeVisible();
  await expect(canvas.getByText("1.17 GiB · StremThru")).toBeVisible();
});

export const SeasonPack = meta.story({
  args: {
    stream: {
      infoHash: "a1b2c3d4e5f60718293a4b5c6d7e8f9012345678",
      parsedData: {
        rawTitle: "Breaking.Bad.S01.1080p.BluRay.x265.10bit.AAC.5.1",
        resolution: "1080p",
        quality: "BluRay",
        codec: "hevc",
        bitDepth: "10bit",
        audio: ["AAC"],
        channels: ["5.1"],
        languages: [],
        seasons: [1],
        episodes: [],
      },
    },
    files: [
      {
        id: "0d3c1b2a-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
        originalFilename: "Breaking.Bad.S01E03.1080p.BluRay.x265.10bit.mkv",
        size: 734_003_200,
        pluginDisplayName: "StremThru",
        provider: "realdebrid",
      },
    ],
  },
});

SeasonPack.test(
  "Shows the season the stream contains and the episode's file",
  async ({ canvas }) => {
    await expect(await canvas.findByText("Season 1")).toBeVisible();
    await expect(
      canvas.getByText("Breaking.Bad.S01E03.1080p.BluRay.x265.10bit.mkv"),
    ).toBeVisible();
    await expect(
      canvas.getByText("700 MiB · StremThru (realdebrid)"),
    ).toBeVisible();
  },
);

export const NoFilesYet = meta.story({
  args: { files: [] },
});

NoFilesYet.test("Says that the stream has no files yet", async ({ canvas }) => {
  await expect(
    await canvas.findByText(
      "No files yet. Riven adds them once the stream has downloaded.",
    ),
  ).toBeVisible();
});

export const NoStream = meta.story({
  args: { stream: null, files: [] },
});

NoStream.test(
  "Says that the item isn't using a stream yet",
  async ({ canvas }) => {
    await expect(
      await canvas.findByText("Riven isn't using a stream for this yet."),
    ).toBeVisible();
    await expect(
      canvas.queryByRole("heading", { name: "Info hash" }),
    ).not.toBeInTheDocument();
  },
);
