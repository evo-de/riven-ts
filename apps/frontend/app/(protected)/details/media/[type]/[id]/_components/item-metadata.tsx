import { cn } from "cn";

import { fly } from "#components/_animations/fly.ts";

import { MoreDetailsPanel } from "./more-details-panel";

import type { IndexerData } from "#app/_types/__generated__/graphql.ts";
import type { ReactNode } from "react";

interface ItemMetadataProps {
  data: Pick<
    IndexerData,
    | "budget"
    | "revenue"
    | "originCountry"
    | "spokenLanguages"
    | "productionCompanies"
    | "homepage"
    | "imdbId"
    | "type"
  >;
  /**
   * The stream the media item is using, shown beside its details.
   */
  currentStream?: ReactNode;
}

export function ItemMetadata({ data, currentStream }: ItemMetadataProps) {
  return (
    <section
      className={cn(
        `
          mt-8 delay-600 animation-duration-400
          md:mt-12
        `,
        fly,
      )}
    >
      <div
        className="
          flex max-w-7xl flex-col gap-8
          lg:flex-row lg:gap-12
        "
      >
        <MoreDetailsPanel
          budget={data.budget ?? null}
          revenue={data.revenue ?? null}
          originCountry={data.originCountry ?? []}
          spokenLanguages={data.spokenLanguages ?? []}
          productionCompanies={data.productionCompanies ?? []}
          homepage={data.homepage ?? null}
          imdbId={data.imdbId ?? null}
          externalLinks={[]}
        />
        {currentStream}
      </div>
    </section>
  );
}
