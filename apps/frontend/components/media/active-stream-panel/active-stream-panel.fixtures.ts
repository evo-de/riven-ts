import type { ActiveStream, ActiveStreamFile } from "./active-stream-panel.tsx";

export const movieStream = {
  infoHash: "eb042f3eeeb5e31e14e45d857426209ec98899c0",
  parsedData: {
    rawTitle:
      "Spider-Man.Brand.New.Day.[2026].2160p.UHD.DV.HDR10+.Bluray.Remux.H265.TrueHD.Atmos.7.1.Msub.[-=BlacK_PearL=-].mkv",
    resolution: "2160p",
    quality: "BluRay REMUX",
    remux: true,
    codec: "hevc",
    hdr: ["DV", "HDR10+"],
    audio: ["TrueHD", "Atmos"],
    channels: ["7.1"],
    languages: [],
    seasons: [],
    episodes: [],
  },
} satisfies ActiveStream;

export const movieFile = {
  id: "8b0f6f8e-3c4a-4d55-9a8e-2f1d6c7b5a01",
  originalFilename:
    "Spider-Man.Brand.New.Day.2026.2160p.UHD.DV.HDR10+.Bluray.Remux.H265.TrueHD.Atmos.7.1.mkv",
  size: 2_541_099_782,
  pluginDisplayName: "StremThru",
  provider: "torbox",
} satisfies ActiveStreamFile;
