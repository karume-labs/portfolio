"use client";

import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Button } from "@/components/ui/button";

const BackToTopButton = () => {
  const lenis = useSmoothScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (!isVisible) return null;

  return (
    <Button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollToTop}
      className="fixed bottom-5 right-3 rounded-full z-50 size-10 duration-300 animate-in fade-in zoom-in"
      size="icon"
    >
      <ChevronUp className="size-8" />
    </Button>
  );
};

export default BackToTopButton;
