/** Localized bilingual string used by the Android theme catalog. */
export type LocalizedText = {
  en: string;
  zh: string;
};

/** Background renderer type. Currently only "video" is supported. */
export type ThemeBackgroundType = "video";

/** Selectable packaged video profile for a theme. */
export type ThemeVideoVariant = {
  id: string;
  label: string;
  codec: "avc" | "hevc" | "vp9" | "av1";
  container: "mp4" | "webm" | "mkv";
  width: number;
  height: number;
  frameRate: number;
  bitrateKbps?: number;
  downloadUrl: string;
  sizeBytes: number;
  sha256: string;
};

/**
 * Theme catalog entry returned by GET /api/v1/themes.
 * Field names are camelCase and match the Android client contract.
 */
export type ThemeEntry = {
  id: string;
  version: number;
  name: LocalizedText;
  slogan?: LocalizedText;
  /** @deprecated Prefer slogan. Kept for short-term client compatibility. */
  description?: LocalizedText;
  coverUrl: string;
  /** @deprecated Prefer coverUrl. Kept equal to coverUrl for compatibility. */
  previewUrl?: string;
  posterUrl: string;
  downloadUrl: string;
  sizeBytes: number;
  /** SHA-256 of the theme zip, 64 lowercase hex chars. */
  sha256: string;
  /** Optional device-selectable packaged video profiles. */
  variants?: ThemeVideoVariant[];
  backgroundType: ThemeBackgroundType;
  isPublic: boolean;
  bundled?: boolean;
  trackCount?: number;
  sortOrder?: number;
  minAppVersionCode?: number;
  changelog?: LocalizedText;
};

export type ThemeCatalog = {
  updatedAt: string;
  themes: ThemeEntry[];
};

const SHA256_HEX = /^[a-f0-9]{64}$/;

export function assertThemeEntry(entry: ThemeEntry): void {
  if (!entry.id) {
    throw new Error("ThemeEntry.id is required");
  }
  if (!Number.isInteger(entry.version) || entry.version < 1) {
    throw new Error(`ThemeEntry(${entry.id}).version must be an integer >= 1`);
  }
  if (!entry.name?.en || !entry.name?.zh) {
    throw new Error(`ThemeEntry(${entry.id}).name must include en and zh`);
  }
  if (!entry.coverUrl) {
    throw new Error(`ThemeEntry(${entry.id}).coverUrl is required`);
  }
  if (!entry.posterUrl) {
    throw new Error(`ThemeEntry(${entry.id}).posterUrl is required`);
  }
  if (!entry.downloadUrl) {
    throw new Error(`ThemeEntry(${entry.id}).downloadUrl is required`);
  }
  if (!Number.isInteger(entry.sizeBytes) || entry.sizeBytes < 0) {
    throw new Error(`ThemeEntry(${entry.id}).sizeBytes must be an integer >= 0`);
  }
  if (!SHA256_HEX.test(entry.sha256)) {
    throw new Error(
      `ThemeEntry(${entry.id}).sha256 must be 64 lowercase hex characters`,
    );
  }
  if (entry.backgroundType !== "video") {
    throw new Error(
      `ThemeEntry(${entry.id}).backgroundType must be "video" (got ${entry.backgroundType})`,
    );
  }
  if (typeof entry.isPublic !== "boolean") {
    throw new Error(`ThemeEntry(${entry.id}).isPublic must be a boolean`);
  }
  for (const variant of entry.variants ?? []) {
    if (!variant.id || !variant.downloadUrl) {
      throw new Error(`ThemeEntry(${entry.id}) variants require id and downloadUrl`);
    }
    if (!Number.isInteger(variant.width) || variant.width < 1 ||
        !Number.isInteger(variant.height) || variant.height < 1 ||
        !Number.isFinite(variant.frameRate) || variant.frameRate <= 0) {
      throw new Error(`ThemeEntry(${entry.id}) variant ${variant.id} has invalid video dimensions`);
    }
    if (!Number.isInteger(variant.sizeBytes) || variant.sizeBytes < 0) {
      throw new Error(`ThemeEntry(${entry.id}) variant ${variant.id} has invalid sizeBytes`);
    }
    if (!SHA256_HEX.test(variant.sha256)) {
      throw new Error(`ThemeEntry(${entry.id}) variant ${variant.id} has invalid SHA-256`);
    }
  }
}

export function assertThemeCatalog(catalog: ThemeCatalog): void {
  if (!catalog.updatedAt) {
    throw new Error("ThemeCatalog.updatedAt is required");
  }
  if (!Array.isArray(catalog.themes)) {
    throw new Error("ThemeCatalog.themes must be an array");
  }
  for (const entry of catalog.themes) {
    assertThemeEntry(entry);
  }
}
