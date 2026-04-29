"use client";

import { motion } from "framer-motion";
import { BarChart3, Home, MessageSquareText, Mic2, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { MotionLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/interview", label: "Interview", icon: Mic2 },
  { href: "/feedback", label: "Feedback", icon: MessageSquareText },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/[0.45] backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-[0_0_22px_rgba(59,130,246,0.22)]">
            <Sparkles className="h-5 w-5 text-cyan-300 transition group-hover:text-blue-300" />
          </span>
          <span className="hidden text-base font-semibold text-white sm:inline">
            ClariQ
          </span>
        </Link>

        <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.055] p-1 text-sm text-white/70 shadow-2xl shadow-black/20 backdrop-blur-xl">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative flex h-10 items-center gap-2 rounded-full px-3 transition hover:text-white sm:px-4",
                  active && "text-white"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10 shadow-[0_0_18px_rgba(59,130,246,0.24)]"
                    transition={{ type: "spring", stiffness: 430, damping: 34 }}
                  />
                ) : null}
                <Icon className="relative h-4 w-4" />
                <span className="relative hidden md:inline">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <MotionLink href="/interview" className="hidden sm:inline-flex">
          <Mic2 className="h-4 w-4" />
          Start
        </MotionLink>
      </div>
    </header>
  );
}
