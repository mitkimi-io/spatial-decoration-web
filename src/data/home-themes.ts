import themesData from "@/data/themes.json";
import { publicAssetPath } from "@/lib/api-origin";

export type HomeTheme = {
  id: string;
  nameZh: string;
  nameEn: string;
  description: string;
  coverUrl: string;
};

export const HOME_THEMES: HomeTheme[] = themesData.themes.map((theme) => ({
  id: theme.id,
  nameZh: theme.name.zh,
  nameEn: theme.name.en,
  description: theme.slogan.zh,
  coverUrl: publicAssetPath(theme.coverUrl),
}));
