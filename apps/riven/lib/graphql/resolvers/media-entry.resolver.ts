import { MediaEntry } from "@repo/util-plugin-sdk/dto/entities";

import { Authorized, FieldResolver, Resolver, Root } from "type-graphql";

import { CoreContext } from "#graphql/decorators/core-context.ts";

@Authorized()
@Resolver(() => MediaEntry)
export class MediaEntryResolver {
  @FieldResolver(() => String, {
    description:
      "The title of the plugin that downloaded the file, or its name when it has none.",
  })
  public pluginDisplayName(
    @Root() { plugin }: MediaEntry,
    @CoreContext() { settingsManager }: CoreContext,
  ) {
    return settingsManager.getPluginTitle(plugin) ?? plugin;
  }
}
