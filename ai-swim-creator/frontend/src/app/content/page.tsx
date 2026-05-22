"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import ContentPreview from "@/components/ContentPreview";
import { useContentStore } from "@/store/contentStore";
import { api } from "@/lib/api";

const platforms = ["all", "instagram", "tiktok", "youtube"];
const statuses = ["all", "draft", "published"];

export default function ContentPage() {
  const { contents, fetchContents } = useContentStore();
  const router = useRouter();
  const [platformFilter, setPlatformFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    fetchContents();
  }, [fetchContents]);

  const filtered = contents.filter((c) => {
    if (platformFilter !== "all" && c.platform !== platformFilter) return false;
    if (statusFilter !== "all" && c.status !== statusFilter) return false;
    return true;
  });

  const handlePublish = async (id: string) => {
    try {
      await api.publishContent(id);
      fetchContents();
    } catch {
      // fallback: just refresh
      fetchContents();
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white">Content Library</h1>
          <p className="mt-1 text-sm text-slate-400">Browse and manage your AI-generated content</p>
        </motion.div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-400">Platform:</span>
            <div className="flex gap-1">
              {platforms.map((p) => (
                <button
                  key={p}
                  onClick={() => setPlatformFilter(p)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    platformFilter === p
                      ? "bg-cyan-400/10 text-cyan-400"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-400">Status:</span>
            <div className="flex gap-1">
              {statuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    statusFilter === s
                      ? "bg-cyan-400/10 text-cyan-400"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((content, i) => (
            <motion.div
              key={content.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <ContentPreview
                content={content}
                onEdit={(id) => router.push(`/content/${id}`)}
                onPublish={handlePublish}
              />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 text-center">
            <p className="text-slate-500">No content found matching your filters.</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
