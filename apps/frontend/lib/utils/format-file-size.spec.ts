import { expect, it } from "vitest";

import { formatFileSize } from "./format-file-size.ts";

it.for([
  [512, "512 B"],
  [1536, "1.5 KiB"],
  [734_003_200, "700 MiB"],
  [2_541_099_782, "2.37 GiB"],
  [3 * 1024 ** 4, "3 TiB"],
] as const)("formats %d bytes as %s", ([bytes, expected]) => {
  expect(formatFileSize(bytes)).toBe(expected);
});
