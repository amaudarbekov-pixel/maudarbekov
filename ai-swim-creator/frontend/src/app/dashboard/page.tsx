"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  ChartBarIcon,
  RocketLaunchIcon,
  ArrowUpTrayIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import AppShell from "@/components/AppShell";
import StatCard from "@/components/StatCard";
import TrainingCard from "@/components/TrainingCard";
import Modal from "@/components/Modal";
import { useTrainingStore } from "@/store/trainingStore";
import { useContentStore } from "@/store/contentStore";

export default function DashboardPage() {
  const { trainings, fetchTrainings } = useTrainingStore();
  const { generateContent } = useContentStore();
  const router = useRouter();
  const [generateModal, setGenerateModal] = useState<string | null>(null);
  const [platform, setPlatform] = useState("instagram");

  useEffect(() => {
    fetchTrainings();
  }, [fetchTrainings]);

  const handleGenerate = async () => {
    if (!generateModal) return;
    try {
      await generateContent(generateModal, platform);
      setGenerateModal(null);
      router.push("/content");
    } catch {
      // handled by store
    }
  };

  const recommendations = [
    "Post your backstroke recovery swim with a mindfulness angle — relaxation content performs well on weekends.",
    "Your IM training had a fatigue score of 8 — great for an \"ultra mentality\" narrative hook.",
    "Consider creating a TikTok showing pace progression over your last 4 sessions.",
  ];

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-lg font-bold text-white">Dashboard</h1>
          <p className="text-xs text-slate-400">Your swimming content hub</p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            icon={<ClipboardDocumentListIcon className="h-4 w-4" />}
            label="Total Trainings"
            value={trainings.length || 12}
            trend={{ value: 8, up: true }}
          />
          <StatCard
            icon={<DocumentTextIcon className="h-4 w-4" />}
            label="Content Generated"
            value={24}
            trend={{ value: 15, up: true }}
          />
          <StatCard
            icon={<ChartBarIcon className="h-4 w-4" />}
            label="Engagement Rate"
            value="4.8%"
            trend={{ value: 12, up: true }}
          />
          <StatCard
            icon={<RocketLaunchIcon className="h-4 w-4" />}
            label="Posts Published"
            value={18}
            trend={{ value: 5, up: true }}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Recent Trainings */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Recent Trainings</h2>
              <button
                onClick={() => router.push("/upload")}
                className="text-sm text-cyan-400 hover:text-cyan-300"
              >
                View all
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {trainings.slice(0, 4).map((training) => (
                <TrainingCard
                  key={training.id}
                  training={training}
                  onGenerate={(id) => setGenerateModal(id)}
                />
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="rounded-lg border border-slate-700 bg-slate-800 p-3">
              <h2 className="mb-2 text-sm font-semibold text-white">Quick Actions</h2>
              <div className="space-y-1.5">
                <button
                  onClick={() => router.push("/upload")}
                  className="flex w-full items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-left text-xs text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-700/50"
                >
                  <ArrowUpTrayIcon className="h-4 w-4 text-blue-400" />
                  Upload Training
                </button>
                <button
                  onClick={() => router.push("/content")}
                  className="flex w-full items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-left text-xs text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-700/50"
                >
                  <SparklesIcon className="h-4 w-4 text-cyan-400" />
                  Generate Content
                </button>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="rounded-lg border border-slate-700 bg-slate-800 p-3">
              <h2 className="mb-2 text-sm font-semibold text-white">AI Recommendations</h2>
              <ul className="space-y-2">
                {recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-xs text-slate-400">
                    <SparklesIcon className="mt-0.5 h-3 w-3 shrink-0 text-cyan-400" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Generate Content Modal */}
      <Modal
        isOpen={!!generateModal}
        onClose={() => setGenerateModal(null)}
        title="Generate Content"
      >
        <p className="mb-4 text-sm text-slate-400">
          Choose the platform for your AI-generated content.
        </p>
        <div className="mb-6 space-y-2">
          {["instagram", "tiktok", "youtube"].map((p) => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors ${
                platform === p
                  ? "border-cyan-400 bg-cyan-400/10 text-white"
                  : "border-slate-700 text-slate-300 hover:border-slate-600"
              }`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
        <button
          onClick={handleGenerate}
          className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2.5 font-medium text-white transition-opacity hover:opacity-90"
        >
          Generate
        </button>
      </Modal>
    </AppShell>
  );
}
