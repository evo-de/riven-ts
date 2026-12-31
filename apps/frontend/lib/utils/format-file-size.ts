const UNITS = ["KiB", "MiB", "GiB", "TiB"] as const;

/**
 * Formats a size in bytes with binary units, the units Riven reports file sizes in.
 *
 * @example formatFileSize(2_541_099_782) // "2.37 GiB"
 */
export function formatFileSize(bytes: number) {
  let size = bytes;
  let unit = "B";

  for (const nextUnit of UNITS) {
    if (size < 1024) {
      break;
    }

    size /= 1024;
    unit = nextUnit;
  }

  const formattedSize = Intl.NumberFormat(navigator.language, {
    maximumFractionDigits: 2,
  }).format(size);

  return `${formattedSize} ${unit}`;
}
