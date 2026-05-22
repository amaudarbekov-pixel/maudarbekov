"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  trend?: { value: number; up: boolean };
}

export default function StatCard({ icon, label, value, trend }: StatCardProps) {
  return (
    <motion.div
      className="rounded-lg border border-slate-700 bg-slate-800 p-3"
      whileHover={{ scale: 1.02, borderColor: "rgb(56 189 248)" }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between">
        <div className="rounded-md bg-blue-500/10 p-1.5 text-blue-400">{icon}</div>
        {trend && (
          <div
            className={`flex items-center gap-0.5 text-xs font-medium ${
              trend.up ? "text-emerald-400" : "text-red-400"
            }`}
          >
            <svg
              className={`h-3 w-3 ${trend.up ? "" : "rotate-180"}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
            {trend.value}%
          </div>
        )}
      </div>
      <p className="mt-2 text-lg font-bold text-white">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </motion.div>
  );
}
