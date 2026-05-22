/**
 * When running behind code-server proxy (code.oqu.kz/proxy/3006/),
 * internal links need /proxy/3006/ prefix so browser routes correctly.
 * Code-server strips the prefix before forwarding to Next.js.
 */
export const PROXY_PREFIX = process.env.NEXT_PUBLIC_PROXY_PREFIX || "";

export function proxyHref(path: string): string {
  if (!PROXY_PREFIX) return path;
  if (path.startsWith("http")) return path;
  if (path.startsWith(PROXY_PREFIX)) return path;
  return `${PROXY_PREFIX}${path}`;
}
