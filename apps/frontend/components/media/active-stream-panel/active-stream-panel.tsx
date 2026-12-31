import { cn } from "cn";

import { Badge } from "#components/_ui/badge.tsx";
import { SectionHeading } from "#components/media/section-heading/section-heading.tsx";
import { describeStream, getRawTitle } from "#lib/utils/describe-stream.ts";
import { formatFileSize } from "#lib/utils/format-file-size.ts";

export interface ActiveStream {
  infoHash: string;
  parsedData: Record<string, unknown>;
}

export interface ActiveStreamFile {
  id: string;
  originalFilename: string;
  /**
   * The file's size in bytes.
   */
  size: number;
  /**
   * The title of the downloader plugin the file came from.
   */
  pluginDisplayName: string;
  /**
   * The downloader's provider, such as a debrid service, if it has any.
   */
  provider: string | null;
}

export interface ActiveStreamPanelProps {
  /**
   * The stream the media item is using, or `null` if it isn't using one yet.
   */
  stream: ActiveStream | null;
  /**
   * The media files Riven made from the stream.
   */
  files: ActiveStreamFile[];
  className?: string | undefined;
}

const labelClassName =
  "text-xs font-semibold tracking-wider text-muted-foreground uppercase";

function describeSource({ pluginDisplayName, provider }: ActiveStreamFile) {
  return provider ? `${pluginDisplayName} (${provider})` : pluginDisplayName;
}

/**
 * Shows the stream a media item is using, and the files Riven made from it.
 */
export function ActiveStreamPanel({
  stream,
  files,
  className,
}: ActiveStreamPanelProps) {
  return (
    <section
      aria-label="Current stream"
      className={cn("min-w-0 flex-1", className)}
    >
      <SectionHeading title="Current Stream" />
      {stream ? (
        <div className="flex flex-col gap-6 text-sm">
          <div className="flex flex-col gap-2">
            <h3 className={labelClassName}>Stream</h3>
            <p className="font-mono text-xs break-all text-foreground">
              {getRawTitle(stream.parsedData) ?? stream.infoHash}
            </p>
            <ul aria-label="Details" className="flex flex-wrap gap-1">
              {describeStream(stream.parsedData).map((label, index) => (
                <li key={`${index.toString()}-${label}`}>
                  <Badge variant="secondary">{label}</Badge>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className={labelClassName}>Info hash</h3>
            <p className="font-mono text-xs break-all text-foreground">
              {stream.infoHash}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className={labelClassName}>
              {files.length === 1 ? "File" : "Files"}
            </h3>
            {files.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {files.map((file) => (
                  <li key={file.id} className="flex flex-col gap-1">
                    <span className="font-mono text-xs break-all text-foreground">
                      {file.originalFilename}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatFileSize(file.size)} · {describeSource(file)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">
                No files yet. Riven adds them once the stream has downloaded.
              </p>
            )}
          </div>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Riven isn&apos;t using a stream for this yet.
        </p>
      )}
    </section>
  );
}
