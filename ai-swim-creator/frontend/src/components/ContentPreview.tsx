"use client";

import { motion } from "framer-motion";
import { Content } from "@/lib/api";
import { useInstagramStore } from "@/store/instagramStore";

interface ContentPreviewProps {
  content: Content;
  onPublish?: (id: string) => void;
  onEdit?: (id: string) => void;
}

function InstagramSmallIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

const platformBadge: Record<string, { bg: string; label: string }> = {
  instagram: { bg: "bg-gradient-to-r from-purple-500 to-pink-500", label: "Instagram" },
  tiktok: { bg: "bg-black border border-slate-600", label: "TikTok" },
  youtube: { bg: "bg-red-600", label: "YouTube" },
};

export default function ContentPreview({ content, onPublish, onEdit }: ContentPreviewProps) {
  const { connected: igConnected } = useInstagramStore();
  const badge = platformBadge[content.platform] || {
    bg: "bg-slate-600",
    label: content.platform,
  };

  return (
    <motion.div
      className="flex flex-col rounded-xl border border-slate-700 bg-slate-800 p-5"
      whileHover={{ y: -2, borderColor: "rgb(56 189 248)" }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium text-white ${badge.bg}`}>
          {badge.label}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
            content.status === "published"
              ? "bg-emerald-500/20 text-emerald-400"
              : "bg-amber-500/20 text-amber-400"
          }`}
        >
          {content.status}
        </span>
      </div>

      <h3 className="mt-3 text-sm font-semibold leading-snug text-white">{content.hook}</h3>

      <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-400">{content.caption}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {content.hashtags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-xs text-cyan-400">
            {tag}
          </span>
        ))}
        {content.hashtags.length > 3 && (
          <span className="text-xs text-slate-500">+{content.hashtags.length - 3}</span>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        {onEdit && (
          <button
            onClick={() => onEdit(content.id)}
            className="flex-1 rounded-lg border border-slate-600 px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-700"
          >
            Edit
          </button>
        )}
        {onPublish && content.status !== "published" && (
          <button
            onClick={() => onPublish(content.id)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90 ${
              igConnected && content.platform === "instagram"
                ? "bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737]"
                : "bg-gradient-to-r from-blue-500 to-cyan-400"
            }`}
          >
            <span className="flex items-center justify-center gap-1.5">
              {igConnected && content.platform === "instagram" && <InstagramSmallIcon />}
              {igConnected && content.platform === "instagram" ? "Publish to Instagram" : "Publish"}
            </span>
          </button>
        )}
      </div>
    </motion.div>
  );
}
