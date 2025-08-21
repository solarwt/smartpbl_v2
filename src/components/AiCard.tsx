"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export type Agent = {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;         // public/icons/*.png
  href: string;         // 外链/内链
  category: "partner" | "cotutor" | "admin";
  badge?: string;
};

export default function AiCard({ agent }: { agent: Agent }) {
  return (
    <motion.a
      href={agent.href}
      target={agent.href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group block h-full"
    >
      <div className="relative h-full rounded-2xl border border-zinc-200/70 bg-white p-4 md:p-5 shadow-sm transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-0.5">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 md:h-12 md:w-12 rounded-xl border bg-zinc-50 flex items-center justify-center">
            <Image
              src={agent.icon}
              alt={agent.title}
              width={40}
              height={40}
              className="object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-base md:text-lg font-medium text-zinc-900">
                {agent.title}
              </h3>
              {agent.badge && (
                <span className="rounded-full border px-2 py-0.5 text-[10px] md:text-xs text-zinc-600 bg-white/80">
                  {agent.badge}
                </span>
              )}
            </div>
            {agent.subtitle && (
              <p className="mt-0.5 line-clamp-1 text-xs md:text-sm text-zinc-500">
                {agent.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* 分类条 */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
          <div
            className={
              "h-full w-1/3 rounded-full " +
              (agent.category === "partner"
                ? "bg-indigo-400"
                : agent.category === "cotutor"
                ? "bg-emerald-400"
                : "bg-amber-400")
            }
          />
        </div>
      </div>
    </motion.a>
  );
}
