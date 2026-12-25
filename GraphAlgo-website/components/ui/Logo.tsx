import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function GraphAlgoLogo({ className, showWordmark = true, size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-9 w-9";
  const textSize = size === "sm" ? "text-base" : size === "lg" ? "text-3xl" : "text-[18px]";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSize, "shrink-0")}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ga-mark-grad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="52%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" className="fill-[#0A1020] stroke-[#1B2742]" strokeWidth="2.5" />
        <path
          d="M44 18L24 14L14 32L24 50L44 46L49 32H33"
          stroke="url(#ga-mark-grad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 14L33 32L24 50"
          stroke="#A78BFA"
          strokeWidth="1.6"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />
        <circle cx="44" cy="18" r="4" fill="#0A1020" stroke="#22D3EE" strokeWidth="2.4" />
        <circle cx="24" cy="14" r="4" fill="#0A1020" stroke="#60A5FA" strokeWidth="2.4" />
        <circle cx="14" cy="32" r="4" fill="#0A1020" stroke="#A78BFA" strokeWidth="2.4" />
        <circle cx="24" cy="50" r="4" fill="#0A1020" stroke="#3B82F6" strokeWidth="2.4" />
        <circle cx="44" cy="46" r="4" fill="#0A1020" stroke="#22D3EE" strokeWidth="2.4" />
        <circle cx="49" cy="32" r="3.5" fill="#0A1020" stroke="#22D3EE" strokeWidth="2.3" />
        <circle cx="33" cy="32" r="3.8" fill="#A78BFA" />
      </svg>
      {showWordmark && (
        <span className={cn("font-bold tracking-tight text-fg", textSize)}>
          Graph<span className="text-gradient-brand">Algo</span>
        </span>
      )}
    </span>
  );
}
