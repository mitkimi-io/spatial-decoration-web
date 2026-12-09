import themesData from "@/data/themes.json";
import { wrapApiResponse } from "@/lib/api-response";
import { serializeThemeCatalog } from "@/lib/theme-catalog";
import type { ThemeCatalog } from "@/types/themes";

export const dynamic = "force-static";

export function GET() {
  const catalog = serializeThemeCatalog(themesData as ThemeCatalog);
  return Response.json(wrapApiResponse(catalog));
}
