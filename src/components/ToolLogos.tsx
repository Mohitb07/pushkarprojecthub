import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface ToolLogoItem {
  name: string;
  icon: ReactNode;
}

const TOOL_LOGOS: ToolLogoItem[] = [
  {
    name: "Power BI",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <rect x="4" y="12" width="4" height="9" rx="1" fill="#E6A100" />
        <rect x="10" y="8" width="4" height="13" rx="1" fill="#F2C811" />
        <rect x="16" y="3" width="4" height="18" rx="1" fill="#FFE047" />
      </svg>
    ),
  },
  {
    name: "SQL Server",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <ellipse cx="12" cy="5.5" rx="7" ry="2.8" fill="#EF4444" />
        <path
          d="M5 5.5v4.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V5.5"
          fill="#DC2626"
        />
        <path
          d="M5 10v4.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V10"
          fill="#B91C1C"
        />
        <path
          d="M5 14.5V19c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-4.5"
          fill="#991B1B"
        />
        <ellipse
          cx="12"
          cy="5.5"
          rx="7"
          ry="2.8"
          fill="#F87171"
          opacity="0.45"
        />
      </svg>
    ),
  },
  {
    name: "Advanced Excel",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <rect x="7" y="3" width="14" height="18" rx="2" fill="#185C37" />
        <path d="M14 3h5a2 2 0 0 1 2 2v4h-7V3Z" fill="#33C481" />
        <path d="M14 9h7v6h-7V9Z" fill="#21A366" />
        <path d="M14 15h7v4a2 2 0 0 1-2 2h-5v-6Z" fill="#107C41" />
        <rect x="2" y="6" width="12" height="12" rx="2" fill="#107C41" />
        <path
          d="M5.5 9.2 8 12l-2.5 2.8M10.5 9.2 8 12l2.5 2.8"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "VBA Macros",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <rect x="2.5" y="3.5" width="19" height="17" rx="3" fill="#166534" />
        <path
          d="M8.5 9 5.5 12l3 3M15.5 9l3 3-3 3"
          stroke="#4ADE80"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="m13 8-2 8"
          stroke="#FF8C00"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Python",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <path
          d="M11.9 2.5c-4.2 0-3.9 1.8-3.9 1.8v2h4v.7H6.4S3.5 6.7 3.5 11.1c0 4.4 2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.5-2.5h4s2.3.1 2.3-2.2V4.8s.4-2.3-4.4-2.3Zm-2.1 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 21.5c4.2 0 3.9-1.8 3.9-1.8v-2h-4V17h5.6s2.9.3 2.9-4.1c0-4.4-2.5-4.2-2.5-4.2h-1.5v2.1s.1 2.5-2.5 2.5h-4s-2.3-.1-2.3 2.2v3.7s-.4 2.3 4.4 2.3Zm2.1-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: "Google Sheet",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <path
          d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
          fill="#0F9D58"
        />
        <path d="M14 2v5h5l-5-5Z" fill="#87CEAC" />
        <rect
          x="7.5"
          y="10.5"
          width="9"
          height="7.5"
          rx="0.8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.4"
        />
        <path
          d="M7.5 14h9M11.5 10.5V18"
          stroke="#FFFFFF"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  {
    name: "MS Word",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <rect x="7" y="3" width="14" height="18" rx="2" fill="#185ABD" />
        <path d="M7 3h14v4.5H7V3Z" fill="#41A5EE" />
        <path d="M7 7.5h14V12H7V7.5Z" fill="#2B7CD3" />
        <rect x="2" y="6" width="12" height="12" rx="2" fill="#103F91" />
        <path
          d="M4.6 9.3 6 14.7l2-4.4 2 4.4 1.4-5.4"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "PowerPoint",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <circle cx="14" cy="12" r="7.5" fill="#D24726" />
        <path d="M14 4.5A7.5 7.5 0 0 1 21.5 12H14V4.5Z" fill="#FF8F6B" />
        <path d="M14 12h7.5A7.5 7.5 0 0 1 14 19.5V12Z" fill="#ED6C47" />
        <rect x="2" y="6" width="12" height="12" rx="2" fill="#B7371B" />
        <path
          d="M6.2 14.8V9.2h2.2a1.8 1.8 0 0 1 0 3.6H6.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Outlook",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <rect x="8" y="4" width="13.5" height="15" rx="2" fill="#0078D4" />
        <path
          d="m8 7.5 6.75 4.5 6.75-4.5"
          fill="none"
          stroke="#50E6FF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="2" y="6.5" width="11.5" height="11.5" rx="2" fill="#0364B8" />
        <ellipse
          cx="7.75"
          cy="12.25"
          rx="2.6"
          ry="3"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
];

/**
 * Displays crisp vector logos for the analytics and productivity tools listed in About Me.
 */
export function ToolLogos() {
  return (
    <div className="mt-8">
      <Reveal delayMs={0}>
        <div className="mb-4 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-4 w-[3px] rounded-full bg-accent"
          />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Tools &amp; Technologies
          </h3>
        </div>
      </Reveal>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {TOOL_LOGOS.map((tool, index) => (
          <li key={tool.name}>
            <Reveal
              delayMs={index * 60}
              className="flex h-full items-center gap-3 rounded-xl border border-border bg-surface/85 px-4 py-3 transition-colors hover:border-accent/60"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-background/80">
                {tool.icon}
              </span>
              <span className="text-sm font-semibold text-white">
                {tool.name}
              </span>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
