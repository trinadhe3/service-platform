import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  label: string;
  metric: string;
  trend: string;
  trendPositive?: boolean;
  icon: LucideIcon;
  color?: "indigo" | "green" | "blue" | "amber";
  index?: number;
}

const palette = {
  indigo: "from-indigo-500/15 to-indigo-500/5 text-indigo-700 dark:text-indigo-300",
  green: "from-emerald-500/15 to-emerald-500/5 text-emerald-700 dark:text-emerald-300",
  blue: "from-blue-500/15 to-blue-500/5 text-blue-700 dark:text-blue-300",
  amber: "from-amber-500/15 to-amber-500/5 text-amber-700 dark:text-amber-300",
};

export default function StatsCard({ label, metric, trend, trendPositive = true, icon: Icon, color = "indigo", index = 0 }: StatsCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold">{metric}</p>
          <p className={cn("mt-2 text-xs font-semibold", trendPositive ? "text-emerald-600" : "text-rose-600")}>{trend}</p>
        </div>
        <span className={cn("inline-flex rounded-xl bg-gradient-to-br p-2", palette[color])}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </motion.article>
  );
}
