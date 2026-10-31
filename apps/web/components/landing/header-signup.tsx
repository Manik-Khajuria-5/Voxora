"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

export function HeaderSignup() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const heroButton = document.getElementById("hero-signup");
    if (!heroButton) return;
    const observer = new IntersectionObserver(([entry]) =>
      setShown(entry ? !entry.isIntersecting : false),
    );
    observer.observe(heroButton);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence initial={false}>
      {shown && (
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Button asChild size="lg" className="max-sm:px-4">
            <Link href="/signup">
              Get started <ArrowUpRight className="max-sm:hidden" aria-hidden />
            </Link>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
