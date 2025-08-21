"use client";
import { motion } from "framer-motion";

export default function Banner() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-zinc-200/60 bg-gradient-to-br from-white to-zinc-50 p-8 md:p-12 shadow-sm">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="max-w-3xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs md:text-sm text-zinc-600 bg-white/60">
          SmartPBL · AI Agent Hub
        </span>
        <h1 className="mt-4 text-2xl md:text-4xl font-semibold tracking-tight text-zinc-900">
          用智能体重构 PBL 教学流程
        </h1>
        <p className="mt-3 md:mt-4 text-zinc-600">
          Partner · Cotutor · Admin 三大系列，一站式覆盖“备课—授课—评价—改进”全环节。
        </p>
      </motion.div>

      {/* 背景装饰 */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 md:h-64 md:w-64 rounded-full bg-gradient-to-tr from-indigo-200 to-blue-100 blur-3xl opacity-70" />
    </div>
  );
}
