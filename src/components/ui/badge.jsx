import * as React from "react"
import { cn } from "@/utils/cn"

const Badge = ({ className, variant = "default", ...props }) => {
  const variants = {
    default: "bg-slate-100 text-slate-900 border-transparent",
    success: "bg-emerald-50 text-emerald-700 border-emerald-100",
    warning: "bg-amber-50 text-amber-700 border-amber-100",
    destructive: "bg-rose-50 text-rose-700 border-rose-100",
    outline: "bg-transparent text-slate-900 border-slate-200",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest transition-colors focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
