import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface FeatureItem {
  label: string;
  icon: ReactNode;
}

interface GalleryCard {
  title: string;
  scene: ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    label: "Hands-on Training",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-7 w-7"
      >
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M2 19h20" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Real-World Projects",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 16.5 9 4.5 9-4.5" />
      </svg>
    ),
  },
  {
    label: "Expert Mentorship",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        className="h-7 w-7"
      >
        <circle cx="12" cy="8" r="2.5" />
        <circle cx="6.5" cy="10" r="2" />
        <circle cx="17.5" cy="10" r="2" />
        <path d="M8.5 18c0-2 1.6-3.5 3.5-3.5s3.5 1.5 3.5 3.5" />
        <path d="M3.5 18c0-1.6 1.3-2.8 3-2.8M20.5 18c0-1.6-1.3-2.8-3-2.8" />
      </svg>
    ),
  },
  {
    label: "100% Placement Assistance",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        className="h-7 w-7"
      >
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1.3" fill="currentColor" />
        <path d="m16.5 7.5 4-4M17.5 3.5h3v3" />
      </svg>
    ),
  },
  {
    label: "Offline Classroom Training",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="m9.5 9-2 1.8 2 1.8M14.5 9l2 1.8-2 1.8M12.5 8.5l-1 4.5" />
        <path d="M8 20h8" />
      </svg>
    ),
  },
];

const GALLERY_CARDS: GalleryCard[] = [
  {
    title: "Computer Lab",
    scene: (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 150"
        fill="none"
        className="h-full w-full"
      >
        <rect width="240" height="150" fill="#06194c" />
        <circle cx="65" cy="52" r="46" fill="#0ea5e9" opacity="0.16" />
        <circle cx="175" cy="58" r="44" fill="#2563eb" opacity="0.2" />
        {/* Left & Right lab monitors */}
        <rect
          x="26"
          y="28"
          width="82"
          height="54"
          rx="6"
          fill="#041033"
          stroke="#38bdf8"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <rect
          x="35"
          y="38"
          width="38"
          height="6"
          rx="2"
          fill="#38bdf8"
          opacity="0.7"
        />
        <rect
          x="35"
          y="49"
          width="58"
          height="5"
          rx="2"
          fill="#60a5fa"
          opacity="0.35"
        />
        <rect
          x="35"
          y="59"
          width="46"
          height="5"
          rx="2"
          fill="#facc15"
          opacity="0.65"
        />
        <path
          d="M67 82v12M52 94h30"
          stroke="#93c5fd"
          strokeOpacity="0.6"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <rect
          x="132"
          y="28"
          width="82"
          height="54"
          rx="6"
          fill="#041033"
          stroke="#38bdf8"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <rect
          x="142"
          y="40"
          width="12"
          height="30"
          rx="2"
          fill="#38bdf8"
          opacity="0.7"
        />
        <rect
          x="159"
          y="48"
          width="12"
          height="22"
          rx="2"
          fill="#f97316"
          opacity="0.8"
        />
        <rect
          x="176"
          y="36"
          width="12"
          height="34"
          rx="2"
          fill="#38bdf8"
          opacity="0.85"
        />
        <rect
          x="193"
          y="44"
          width="12"
          height="26"
          rx="2"
          fill="#60a5fa"
          opacity="0.5"
        />
        <path
          d="M173 82v12M158 94h30"
          stroke="#93c5fd"
          strokeOpacity="0.6"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Classroom Training",
    scene: (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 150"
        fill="none"
        className="h-full w-full"
      >
        <rect width="240" height="150" fill="#06194c" />
        <circle cx="120" cy="48" r="55" fill="#38bdf8" opacity="0.14" />
        {/* Presentation Board */}
        <rect
          x="44"
          y="18"
          width="152"
          height="64"
          rx="7"
          fill="#041033"
          stroke="#60a5fa"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <path
          d="M64 62 92 44 122 54 156 32 178 40"
          stroke="#38bdf8"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="92" cy="44" r="3" fill="#facc15" />
        <circle cx="156" cy="32" r="3" fill="#ef4444" />
        {/* Learner silhouettes */}
        {[64, 120, 176].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="98" r="7" fill="#93c5fd" opacity="0.7" />
            <path
              d={`M${cx - 14} 118c0-7 6-11 14-11s14 4 14 11`}
              fill="#1d4ed8"
              opacity="0.75"
            />
          </g>
        ))}
      </svg>
    ),
  },
  {
    title: "Live Project Work",
    scene: (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 150"
        fill="none"
        className="h-full w-full"
      >
        <rect width="240" height="150" fill="#06194c" />
        <circle cx="120" cy="60" r="56" fill="#ef4444" opacity="0.12" />
        {/* Connected project nodes */}
        <path
          d="M64 56H176M120 34V82"
          stroke="#38bdf8"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <rect
          x="90"
          y="34"
          width="60"
          height="36"
          rx="6"
          fill="#041033"
          stroke="#ef4444"
          strokeOpacity="0.7"
          strokeWidth="1.6"
        />
        <text
          x="120"
          y="56"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="10"
          fontWeight="700"
          fontFamily="monospace"
        >
          SQL + BI
        </text>
        <rect
          x="26"
          y="42"
          width="42"
          height="28"
          rx="5"
          fill="#09225e"
          stroke="#38bdf8"
          strokeOpacity="0.5"
        />
        <rect
          x="172"
          y="42"
          width="42"
          height="28"
          rx="5"
          fill="#09225e"
          stroke="#38bdf8"
          strokeOpacity="0.5"
        />
        <rect
          x="84"
          y="82"
          width="72"
          height="24"
          rx="5"
          fill="#09225e"
          stroke="#facc15"
          strokeOpacity="0.55"
        />
        <text
          x="120"
          y="97"
          textAnchor="middle"
          fill="#facc15"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          LIVE DEPLOY
        </text>
      </svg>
    ),
  },
  {
    title: "Expert Mentorship",
    scene: (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 150"
        fill="none"
        className="h-full w-full"
      >
        <rect width="240" height="150" fill="#06194c" />
        <circle cx="120" cy="56" r="52" fill="#0ea5e9" opacity="0.16" />
        {/* Roadmap milestones */}
        <path
          d="M46 84C78 84 82 42 120 42C158 42 162 66 194 40"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {[
          { cx: 46, cy: 84, fill: "#38bdf8" },
          { cx: 92, cy: 62, fill: "#60a5fa" },
          { cx: 120, cy: 42, fill: "#facc15" },
          { cx: 162, cy: 54, fill: "#f97316" },
          { cx: 194, cy: 40, fill: "#22c55e" },
        ].map((pt, idx) => (
          <g key={idx}>
            <circle
              cx={pt.cx}
              cy={pt.cy}
              r="6.5"
              fill="#041033"
              stroke={pt.fill}
              strokeWidth="2.2"
            />
            <circle cx={pt.cx} cy={pt.cy} r="2.2" fill={pt.fill} />
          </g>
        ))}
        <rect
          x="68"
          y="92"
          width="104"
          height="18"
          rx="9"
          fill="#041033"
          stroke="#38bdf8"
          strokeOpacity="0.45"
        />
        <text
          x="120"
          y="104"
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="monospace"
        >
          1-ON-1 GUIDANCE
        </text>
      </svg>
    ),
  },
];

function BankIcon({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 9.5 12 4l9 5.5H3Z" />
      <path d="M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 19h18" />
    </svg>
  );
}

/**
 * PLUS-IS Advertisement showcase section featuring brand header, banking project laptop preview,
 * placement guarantee highlight box, feature strip, CTAs, and 4 training showcase cards.
 */
export function AdvertisementSection() {
  return (
    <section
      id="advertisement"
      className="relative scroll-mt-20 py-16 sm:py-20"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Top PLUS-IS Logo + Tagline */}
        <Reveal delayMs={0}>
          <div className="flex flex-col items-center text-center">
            <div className="flex w-full max-w-lg items-center gap-4">
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-transparent to-blue-300/60"
              />
              <Image
                src="/images/logo1.png"
                alt="PLUS-IS Logo"
                width={2144}
                height={860}
                className="h-14 w-auto object-contain sm:h-16"
              />
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-l from-transparent to-blue-300/60"
              />
            </div>

            <div className="mt-1.5 inline-flex flex-col items-end">
              <p className="text-sm font-bold italic tracking-wide text-[#60a5fa] sm:text-base">
                Computer Training institute
              </p>
              <p className="text-xs font-semibold italic tracking-wide text-[#ef4444] sm:text-sm">
                experience the difference
              </p>
            </div>

            <p className="mt-3 text-xs font-medium tracking-[0.18em] text-white/90 sm:text-sm">
              Training <span className="mx-2 text-blue-300/60">|</span> Projects{" "}
              <span className="mx-2 text-blue-300/60">|</span> Placement
            </p>
          </div>
        </Reveal>

        {/* Main Hero Split: Copy + Laptop & Mug Scene */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          <Reveal delayMs={80} className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to upgrade
              <span className="block">
                your <span className="text-[#19a8ff]">career?</span>
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              Join thousands of successful professionals who started their
              journey with PLUS-IS.
            </p>
          </Reveal>

          {/* Laptop & PLUS-IS Mug Workspace Visual */}
          <Reveal delayMs={140} className="lg:col-span-6">
            <Image
              src="/images/plusis-laptop.png"
              alt="Laptop displaying the PLUSIS_BANKING_PROJECT portal alongside a PLUS-IS mug on a dark wood desk"
              width={1376}
              height={768}
              className="mx-auto h-auto w-full max-w-xl object-contain"
            />
          </Reveal>
        </div>

        {/* Glowing Divider + Red Skewed Ribbon Banner */}
        <Reveal delayMs={160}>
          <div className="relative my-10 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#38bdf8]/75 to-transparent shadow-[0_0_16px_rgba(56,189,248,0.65)]"
            />
            <div className="relative -skew-x-12 rounded-md border border-red-400/45 bg-gradient-to-r from-[#991b1b] via-[#dc2626] to-[#b91c1c] px-6 py-2.5 shadow-[0_10px_28px_rgba(220,38,38,0.45)] sm:px-12">
              <p className="skew-x-12 text-center font-mono text-base font-extrabold italic tracking-wide text-white sm:text-xl lg:text-2xl">
                PLUSIS_BANKING_PROJECT
              </p>
            </div>
          </div>
        </Reveal>

        {/* Highlight Box */}
        <Reveal delayMs={200}>
          <div className="grid divide-y divide-blue-400/30 rounded-2xl border border-blue-400/55 bg-[#04143e]/80 shadow-[0_0_30px_rgba(37,99,235,0.2)] backdrop-blur-sm md:grid-cols-12 md:divide-x md:divide-y-0">
            <div className="flex items-center gap-4 p-5 sm:p-6 md:col-span-7">
              <BankIcon className="h-10 w-10 shrink-0 text-white" />
              <p className="text-sm leading-relaxed text-white sm:text-base">
                Open your account with{" "}
                <span className="font-bold text-[#ff3b3b]">PLUSIS</span> and
                enrol on their courses with{" "}
                <span className="font-bold text-[#facc15]">
                  100% Placement Assistance.
                </span>
              </p>
            </div>

            <div className="flex items-center gap-4 p-5 sm:p-6 md:col-span-5">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-10 w-10 shrink-0 text-white"
              >
                <path d="M2 10 12 5l10 5-10 5-10-5Z" />
                <path d="M6 12v4.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V12" />
                <path d="M22 10v5" />
              </svg>
              <p className="text-sm leading-relaxed text-white sm:text-base">
                Build Banking Projects, Gain Real-World Skills, and Get Placed.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 5 Feature Icons Row */}
        <div className="mt-8 grid grid-cols-2 gap-4 divide-blue-400/20 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.label} delayMs={60 + index * 60}>
              <div className="flex h-full flex-col items-center justify-center gap-2.5 rounded-xl border border-blue-400/15 bg-surface/35 px-3 py-4 text-center text-white lg:rounded-none lg:border-0 lg:bg-transparent">
                <span className="text-blue-100">{feature.icon}</span>
                <p className="text-xs font-medium leading-snug text-white/95 sm:text-sm">
                  {feature.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 2 Action CTAs */}
        <Reveal delayMs={180}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href="https://www.plus-is.com/courses"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-cyan-300/60 bg-gradient-to-r from-[#0284c7] via-[#0ea5e9] to-[#2563eb] px-8 text-sm font-bold text-white shadow-[0_0_24px_rgba(14,165,233,0.45)] transition-all hover:brightness-110"
            >
              <span>Explore Courses</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-blue-300/60 bg-[#041236]/85 px-8 text-sm font-semibold text-white transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
            >
              Open PLUSIS Account
            </a>
          </div>
        </Reveal>

        {/* 4 Bottom Showcase Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {GALLERY_CARDS.map((card, index) => (
            <Reveal key={card.title} delayMs={80 + index * 80}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-blue-400/45 bg-[#041236] shadow-lg transition-colors hover:border-[#38bdf8]">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  {card.scene}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02081c]/95 via-transparent to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-3 text-center">
                  <span className="block text-xs font-semibold text-white sm:text-sm">
                    {card.title}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
