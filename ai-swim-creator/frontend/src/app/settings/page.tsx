"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import InstagramConnect from "@/components/InstagramConnect";
import { useAuthStore } from "@/store/authStore";

const defaultHashtagGroups = [
  { name: "Swimming", tags: "#SwimLife #SwimFast #PoolTime #SwimTraining #Swimmer" },
  { name: "Motivation", tags: "#NeverQuit #MorningGrind #AthleteLife #Dedication #NoExcuses" },
  { name: "Competition", tags: "#RaceDay #SwimMeet #PersonalBest #SwimRace #Champion" },
];

export default function SettingsPage() {
  const { user } = useAuthStore();
  const [captionTemplate, setCaptionTemplate] = useState(
    "{hook}\n\n{caption}\n\n{hashtags}\n\n{cta}"
  );
  const [selectedSchedule, setSelectedSchedule] = useState("manual");

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="mt-1 text-slate-400">Manage your account and integrations</p>
        </div>

        {/* Instagram Connection */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">Instagram Integration</h2>
          <InstagramConnect />
        </section>

        {/* Publishing Settings */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="mb-4 text-lg font-semibold text-white">Publishing Settings</h2>
          <div className="space-y-6 rounded-xl border border-slate-700 bg-slate-800 p-6">
            {/* Caption Template */}
            <div>
              <label className="block text-sm font-medium text-slate-300">
                Default Caption Template
              </label>
              <p className="mt-1 text-xs text-slate-500">
                Available variables: {"{hook}"}, {"{caption}"}, {"{hashtags}"}, {"{cta}"}
              </p>
              <textarea
                value={captionTemplate}
                onChange={(e) => setCaptionTemplate(e.target.value)}
                rows={4}
                className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            {/* Hashtag Groups */}
            <div>
              <label className="block text-sm font-medium text-slate-300">Hashtag Groups</label>
              <div className="mt-3 space-y-3">
                {defaultHashtagGroups.map((group) => (
                  <div
                    key={group.name}
                    className="flex items-start gap-3 rounded-lg border border-slate-600 bg-slate-700/50 p-3"
                  >
                    <span className="shrink-0 rounded bg-cyan-500/20 px-2 py-0.5 text-xs font-medium text-cyan-400">
                      {group.name}
                    </span>
                    <span className="text-sm text-slate-400">{group.tags}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Posting Schedule */}
            <div>
              <label className="block text-sm font-medium text-slate-300">Posting Schedule</label>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { value: "manual", label: "Manual", desc: "Publish when ready" },
                  { value: "daily", label: "Daily", desc: "Best time each day" },
                  { value: "optimal", label: "AI Optimal", desc: "AI picks the best time" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedSchedule(option.value)}
                    className={`rounded-lg border p-3 text-left transition-colors ${
                      selectedSchedule === option.value
                        ? "border-cyan-500 bg-cyan-500/10"
                        : "border-slate-600 bg-slate-700/50 hover:border-slate-500"
                    }`}
                  >
                    <span
                      className={`text-sm font-medium ${
                        selectedSchedule === option.value ? "text-cyan-400" : "text-white"
                      }`}
                    >
                      {option.label}
                    </span>
                    <p className="mt-0.5 text-xs text-slate-400">{option.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Account Section */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="mb-4 text-lg font-semibold text-white">Account</h2>
          <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <p className="text-white">{user?.email || "athlete@swimcreator.com"}</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                <div>
                  <p className="text-sm text-slate-400">Username</p>
                  <p className="text-white">{user?.username || "swim_athlete"}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Subscription Tier</p>
                  <p className="text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="rounded bg-gradient-to-r from-blue-500 to-cyan-400 px-2 py-0.5 text-xs font-semibold text-white">
                        PRO
                      </span>
                      Creator Plan
                    </span>
                  </p>
                </div>
                <button className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-700">
                  Manage Plan
                </button>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
