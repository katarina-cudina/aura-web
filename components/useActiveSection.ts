import { useEffect, useState } from "react";

const MOBILE = "(max-width: 640px)";
const ACTIVE_LINE = 120;

// The section currently at the top of the screen, on mobile only
export function useActiveSection(ids: string[]): string | undefined {
  const [activeId, setActiveId] = useState<string>();
  const key = ids.join(" ");

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE);
    let frame = 0;

    function update() {
      frame = 0;
      const current = mobile.matches
        ? key.split(" ").findLast((id) => {
            const section = document.getElementById(id);
            return section !== null && section.getBoundingClientRect().top <= ACTIVE_LINE;
          })
        : undefined;
      setActiveId(current);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return activeId;
}
