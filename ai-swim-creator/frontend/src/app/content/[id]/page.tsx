"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import { useContentStore } from "@/store/contentStore";
import { Content, api } from "@/lib/api";

const platforms = ["instagram", "tiktok", "youtube"];

export default function ContentDetailPage() {
  const params = useParams();
  const { contents, fetchContents } = useContentStore();
  const [content, setContent] = useState<Content | null>(null);
  const [editedCaption, setEditedCaption] = useState("");
  const [editedHook, setEditedHook] = useState("");
  const [editedScript, setEditedScript] = useState("");
  const [editedHashtags, setEditedHashtags] = useState("");
  const [editedCta, setEditedCta] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("");

  useEffect(() => {
    if (contents.length === 0) fetchContents();
  }, [contents.length, fetchContents]);

  useEffect(() => {
    const found = contents.find((c) => c.id === params.id);
    if (found) {
      setContent(found);
      setEditedCaption(found.caption);
      setEditedHook(found.hook);
      setEditedScript(found.script);
      setEditedHashtags(found.hashtags.join(", "));
      setEditedCta(found.cta);
      setSelectedPlatform(found.platform);
    }
  }, [contents, params.id]);

  const handlePublish = async () => {
    if (!content) return;
    try {
      await api.publishContent(content.id);
      fetchContents();
    } catch {
      // mock update
      setContent({ ...content, status: "published" });
    }
  };

  if (!content) {
    return (
      <AppShell>
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white">Content Detail</h1>
          <p className="mt-1 text-sm text-slate-400">Edit and preview your generated content</p>
        </motion.div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Editor */}
          <div className="space-y-4 lg:col-span-3">
            <motion.div
              className="rounded-xl border border-slate-700 bg-slate-800 p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-white">Platform</h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    content.status === "published"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-amber-500/20 text-amber-400"
                  }`}
                >
                  {content.status}
                </span>
              </div>
              <div className="flex gap-2">
                {platforms.map((p) => (
                  <button
                    key={p}
                    onClick={() => setSelectedPlatform(p)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      selectedPlatform === p
                        ? "bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400"
                        : "bg-slate-900 text-slate-400 hover:text-white"
                    }`}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="space-y-4 rounded-xl border border-slate-700 bg-slate-800 p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">Hook</label>
                <input
                  type="text"
                  value={editedHook}
                  onChange={(e) => setEditedHook(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">Caption</label>
                <textarea
                  value={editedCaption}
                  onChange={(e) => setEditedCaption(e.target.value)}
                  rows={5}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">Script</label>
                <textarea
                  value={editedScript}
                  onChange={(e) => setEditedScript(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">Hashtags</label>
                <input
                  type="text"
                  value={editedHashtags}
                  onChange={(e) => setEditedHashtags(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">Call to Action</label>
                <input
                  type="text"
                  value={editedCta}
                  onChange={(e) => setEditedCta(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <button
                onClick={handlePublish}
                disabled={content.status === "published"}
                className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {content.status === "published" ? "Published" : "Publish Content"}
              </button>
            </motion.div>
          </div>

          {/* Phone Preview */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="mb-4 font-semibold text-white">Preview</h2>
              <div className="mx-auto w-full max-w-xs">
                <div className="overflow-hidden rounded-[2rem] border-4 border-slate-600 bg-black">
                  {/* Phone notch */}
                  <div className="flex justify-center bg-black pb-2 pt-3">
                    <div className="h-5 w-24 rounded-full bg-slate-800" />
                  </div>
                  {/* Content */}
                  <div className="min-h-[480px] bg-slate-950 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400" />
                      <div>
                        <p className="text-xs font-semibold text-white">swimcreator</p>
                        <p className="text-[10px] text-slate-500">{selectedPlatform}</p>
                      </div>
                    </div>
                    <div className="mb-3 aspect-square rounded-lg bg-gradient-to-br from-blue-900/50 to-cyan-900/50 p-4">
                      <p className="text-center text-sm font-bold leading-relaxed text-white">
                        {editedHook}
                      </p>
                    </div>
                    <p className="mb-2 text-xs leading-relaxed text-slate-300">{editedCaption}</p>
                    <div className="flex flex-wrap gap-1">
                      {editedHashtags.split(",").map((tag, i) => (
                        <span key={i} className="text-[10px] text-cyan-400">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 text-[10px] font-medium text-blue-400">{editedCta}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
