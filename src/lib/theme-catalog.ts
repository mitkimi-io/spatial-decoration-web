import { resolveApiAssetUrl } from "@/lib/api-origin";
import type { ThemeCatalog, ThemeEntry } from "@/types/themes";
import { assertThemeCatalog } from "@/types/themes";

/**
 * Normalize a theme entry for the Android catalog contract:
 * - prefix cover, poster, and download paths with the API origin
 * - ensure posterUrl falls back to coverUrl
 * - dual-write previewUrl = coverUrl for older clients
 * - dual-write description = slogan for older clients
 */
export function serializeThemeEntry(entry: ThemeEntry): ThemeEntry {
  const coverUrl = resolveApiAssetUrl(entry.coverUrl);
  const posterUrl = resolveApiAssetUrl(entry.posterUrl || entry.coverUrl);
  const downloadUrl = resolveApiAssetUrl(entry.downloadUrl);
  const slogan = entry.slogan;
  const variants = entry.variants?.map((variant) => ({
    ...variant,
    downloadUrl: resolveApiAssetUrl(variant.downloadUrl),
  }));

  return {
    ...entry,
    coverUrl,
    posterUrl,
    downloadUrl,
    ...(variants ? { variants } : {}),
    previewUrl: coverUrl,
    ...(slogan
      ? {
          slogan,
          description: entry.description ?? slogan,
        }
      : {}),
    backgroundType: "video",
    isPublic: entry.isPublic,
    bundled: entry.bundled ?? false,
  };
}

export function serializeThemeCatalog(catalog: ThemeCatalog): ThemeCatalog {
  const serialized: ThemeCatalog = {
    updatedAt: catalog.updatedAt,
    themes: catalog.themes.map(serializeThemeEntry),
  };
  assertThemeCatalog(serialized);
  return serialized;
}
