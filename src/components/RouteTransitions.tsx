"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function RouteTransitions({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="flex min-h-dvh flex-col"
      >
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-background" />
          <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(60%_45%_at_25%_15%,rgba(225,29,72,0.18),transparent_60%),radial-gradient(55%_42%_at_72%_70%,rgba(79,70,229,0.14),transparent_62%)] dark:opacity-[0.22]" />
        </div>
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

