"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface HookSelectorProps {
  hooks: string[];
  onSelect: (hook: string) => void;
  selected?: string;
}

export default function HookSelector({ hooks, onSelect, selected }: HookSelectorProps) {
  const [selectedHook, setSelectedHook] = useState(selected || "");

  const handleSelect = (hook: string) => {
    setSelectedHook(hook);
    onSelect(hook);
  };

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-slate-300">Select a Hook</h3>
      {hooks.map((hook, i) => (
        <motion.button
          key={i}
          onClick={() => handleSelect(hook)}
          className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${
            selectedHook === hook
              ? "border-cyan-400 bg-cyan-400/10 text-white"
              : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600"
          }`}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                selectedHook === hook ? "border-cyan-400" : "border-slate-600"
              }`}
            >
              {selectedHook === hook && <div className="h-2.5 w-2.5 rounded-full bg-cyan-400" />}
            </div>
            <span>{hook}</span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
