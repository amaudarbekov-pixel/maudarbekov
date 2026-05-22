"use client";

import Link from "next/link";
import { prefixPath } from "@/lib/navigation";
import { ComponentProps } from "react";

type NavLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export default function NavLink({ href, ...props }: NavLinkProps) {
  return <Link {...props} href={prefixPath(href)} />;
}
