"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function useSectionTracker(sectionIds: string[], defaultSection?: string) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>(defaultSection || sectionIds[0] || "");
  const idsKey = sectionIds.join(",");

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let highestId = "";
        let maxRatio = 0;
        visibleRatios.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            highestId = id;
          }
        });

        if (highestId && maxRatio > 0) {
          setActiveSection(highestId);
        }
      },
      {
        rootMargin: "-20% 0px -40% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [idsKey, defaultSection, pathname]);

  return activeSection;
}
