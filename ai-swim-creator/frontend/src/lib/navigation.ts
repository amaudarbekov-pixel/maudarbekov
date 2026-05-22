"use client";

import { useRouter as useNextRouter } from "next/navigation";
import { useMemo } from "react";

const PREFIX = process.env.NEXT_PUBLIC_PROXY_PREFIX || "";

export function prefixPath(path: string): string {
  if (!PREFIX) return path;
  if (path.startsWith("http")) return path;
  if (path.startsWith(PREFIX)) return path;
  return `${PREFIX}${path}`;
}

export function useRouter() {
  const router = useNextRouter();
  return useMemo(
    () => ({
      ...router,
      push: (path: string) => router.push(prefixPath(path)),
      replace: (path: string) => router.replace(prefixPath(path)),
    }),
    [router]
  );
}
