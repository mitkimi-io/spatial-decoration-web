const DEV_API_ORIGIN = "http://192.168.75.124:3000/api";
const PROD_API_ORIGIN = "https://vt.mitkimi.com/api";

/** Absolute API origin. Development server vs production static build. */
export function getApiOrigin(): string {
  return process.env.NODE_ENV === "production" ? PROD_API_ORIGIN : DEV_API_ORIGIN;
}

/**
 * Join a site path onto the API origin.
 * `/themes/a/cover.jpg` → `http://192.168.75.124:3000/api/themes/a/cover.jpg` in development.
 */
export function resolveApiAssetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getApiOrigin()}${normalized}`;
}

/** Same asset as a same-origin path, so the website can load it in either environment. */
export function publicAssetPath(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return new URL(path).pathname;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/api" || normalized.startsWith("/api/")) {
    return normalized;
  }
  return `/api${normalized}`;
}
