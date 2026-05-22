"use client";

import { motion } from "framer-motion";
import {
  EyeIcon,
  HeartIcon,
  BookmarkIcon,
  ShareIcon,
} from "@heroicons/react/24/outline";
import AppShell from "@/components/AppShell";
import StatCard from "@/components/StatCard";
import AnalyticsChart from "@/components/AnalyticsChart";

const engagementData = Array.from({ length: 30 }, (_, i) => ({
  date: `May ${i + 1}`,
  engagement: Math.floor(Math.random() * 300 + 100 + i * 5),
  reach: Math.floor(Math.random() * 1500 + 500 + i * 20),
}));

const bestContent = [
  {
    hook: "They said I couldn't hold a 1:30 pace for 3200m",
    platform: "Instagram",
    engagement: "6.2%",
    reach: "12.4K",
  },
  {
    hook: "Open water swimming in choppy conditions is pure mental warfare",
    platform: "YouTube",
    engagement: "5.8%",
    reach: "8.7K",
  },
  {
    hook: "IM sets hit different when butterfly is your weakest stroke",
    platform: "TikTok",
    engagement: "5.1%",
    reach: "15.2K",
  },
];

const bestTimes = [
  { day: "Tuesday", time: "6:00 AM", engagement: "High" },
  { day: "Thursday", time: "7:30 PM", engagement: "Very High" },
  { day: "Saturday", time: "9:00 AM", engagement: "High" },
  { day: "Sunday", time: "11:00 AM", engagement: "Medium" },
];

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="mt-1 text-sm text-slate-400">Track your content performance</p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<EyeIcon className="h-5 w-5" />}
            label="Total Reach"
            value="45.2K"
            trend={{ value: 18, up: true }}
          />
          <StatCard
            icon={<HeartIcon className="h-5 w-5" />}
            label="Avg Engagement"
            value="4.8%"
            trend={{ value: 12, up: true }}
          />
          <StatCard
            icon={<BookmarkIcon className="h-5 w-5" />}
            label="Total Saves"
            value="1,247"
            trend={{ value: 24, up: true }}
          />
          <StatCard
            icon={<ShareIcon className="h-5 w-5" />}
            label="Total Shares"
            value="892"
            trend={{ value: 3, up: false }}
          />
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <AnalyticsChart data={engagementData} title="Engagement Over Last 30 Days" />
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Best Performing Content */}
          <motion.div
            className="rounded-xl border border-slate-700 bg-slate-800 p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h2 className="mb-4 text-lg font-semibold text-white">Best Performing Content</h2>
            <div className="space-y-3">
              {bestContent.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{item.hook}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.platform}</p>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="text-sm font-semibold text-cyan-400">{item.engagement}</p>
                    <p className="text-xs text-slate-500">{item.reach} reach</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Best Posting Times */}
          <motion.div
            className="rounded-xl border border-slate-700 bg-slate-800 p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="mb-4 text-lg font-semibold text-white">Best Posting Times</h2>
            <div className="space-y-3">
              {bestTimes.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{item.day}</p>
                    <p className="text-xs text-slate-500">{item.time}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      item.engagement === "Very High"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : item.engagement === "High"
                          ? "bg-blue-500/20 text-blue-400"
                          : "bg-amber-500/20 text-amber-400"
                    }`}
                  >
                    {item.engagement}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
}
