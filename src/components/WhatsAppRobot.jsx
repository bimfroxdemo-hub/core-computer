// Animated robot that says "Hi!" and waves every few seconds.
// Clicking it opens WhatsApp.

import { useEffect, useState } from "react";

const WA_LINK =
  "https://wa.me/918905120550?text=Hello%2C%20I%20need%20help%20with%20computers%20%2F%20CCTV.";

const MESSAGES = [
  "Hi! 👋 Connect with us on WhatsApp",
  "Need help? Chat with us on WhatsApp",
  "Get a free quote on WhatsApp",
  "Talk to our team on WhatsApp",
];

export default function WhatsAppRobot() {
  const [greeting, setGreeting] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  // Greet for ~4s, rest for ~7s, repeat.
  useEffect(() => {
    let alive = true;
    let timer;

    const cycle = (show) => {
      if (!alive) return;
      setGreeting(show);
      if (!show) setMsgIndex((i) => (i + 1) % MESSAGES.length);
      timer = setTimeout(() => cycle(!show), show ? 4200 : 7000);
    };

    timer = setTimeout(() => cycle(true), 2500);

    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`cc-bot group relative block select-none ${
        greeting ? "is-greeting" : ""
      }`}
    >
      {/* Speech bubble */}
      <span
        className={`pointer-events-none absolute bottom-[58%] right-[72%] w-max origin-bottom-right rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xl ring-1 ring-slate-200 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 ${
          greeting ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        {MESSAGES[msgIndex]}
      </span>

      <svg
        viewBox="0 0 100 112"
        className="cc-bot-float h-[84px] w-[76px] drop-shadow-[0_10px_14px_rgba(2,60,110,0.35)] sm:h-[96px] sm:w-[86px]"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ccHead" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#cfe6ff" />
          </linearGradient>
          <linearGradient id="ccBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
          <radialGradient id="ccEye" cx="0.5" cy="0.4" r="0.7">
            <stop offset="0" stopColor="#c8fbff" />
            <stop offset="1" stopColor="#22d3ee" />
          </radialGradient>
        </defs>

        {/* Antenna */}
        <line x1="50" y1="9" x2="50" y2="20" stroke="#1e3a8a" strokeWidth="3" strokeLinecap="round" />
        <circle className="cc-bot-antenna" cx="50" cy="7" r="4.6" fill="#22c55e" />

        {/* Left arm (resting) */}
        <rect x="19" y="70" width="9" height="22" rx="4.5" fill="#1d4ed8" />
        <circle cx="23.5" cy="93" r="5.6" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />

        {/* Body */}
        <rect x="27" y="64" width="46" height="36" rx="15" fill="url(#ccBody)" />
        <rect x="35" y="99" width="9" height="8" rx="3" fill="#1e3a8a" />
        <rect x="56" y="99" width="9" height="8" rx="3" fill="#1e3a8a" />

        {/* WhatsApp-style chest badge */}
        <circle cx="50" cy="82" r="10.5" fill="#25d366" stroke="#ffffff" strokeWidth="2.2" />
        <path
          d="M50 75.6a6.4 6.4 0 0 0-5.5 9.7l-.9 3.2 3.3-.9A6.4 6.4 0 1 0 50 75.6Z"
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M47.6 79.4c.2 2.2 2.4 4.4 4.6 4.6l1.2-1.3-1.8-1-.9.5c-.9-.4-1.5-1-1.9-1.9l.5-.9-1-1.8-1.2 1.3Z"
          fill="#fff"
        />

        {/* Right arm (waves) */}
        <g className="cc-bot-arm">
          <rect x="72" y="70" width="9" height="22" rx="4.5" fill="#1d4ed8" />
          <circle cx="76.5" cy="93" r="5.6" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2" />
        </g>

        {/* Ears */}
        <rect x="12" y="32" width="8" height="16" rx="4" fill="#1d4ed8" />
        <rect x="80" y="32" width="8" height="16" rx="4" fill="#1d4ed8" />

        {/* Head */}
        <rect x="18" y="19" width="64" height="46" rx="19" fill="url(#ccHead)" stroke="#93c5fd" strokeWidth="1.5" />
        <rect x="26" y="26" width="48" height="31" rx="14" fill="#0b1d3a" />

        {/* Eyes */}
        <g className="cc-bot-eyes">
          <ellipse cx="40" cy="39" rx="5.6" ry="6.4" fill="url(#ccEye)" />
          <ellipse cx="60" cy="39" rx="5.6" ry="6.4" fill="url(#ccEye)" />
        </g>

        {/* Smile (wider while greeting) */}
        <path
          className="cc-bot-smile"
          d="M42 49.5q8 6.5 16 0"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Cheeks */}
        <circle cx="33" cy="48" r="2.6" fill="#f472b6" opacity="0.55" />
        <circle cx="67" cy="48" r="2.6" fill="#f472b6" opacity="0.55" />
      </svg>
    </a>
  );
}
