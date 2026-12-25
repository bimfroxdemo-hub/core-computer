// Scroll progress bar + floating WhatsApp / back-to-top buttons.

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import WhatsAppRobot from "./WhatsAppRobot.jsx";

export default function FloatingActions() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const showTop = progress > 0.08;

  return (
    <>
      {/* Reading progress */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[3px] w-full bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2 sm:bottom-4 sm:right-5">
        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          aria-label="Back to top"
          className={`grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:text-sky-600 ${
            showTop
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <ArrowUp size={18} />
        </button>

        <WhatsAppRobot />
      </div>
    </>
  );
}
