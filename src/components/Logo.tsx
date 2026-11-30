// Text wordmark: "admastr" followed by two lime slashes (works on blue and white backgrounds).
const Logo = ({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) => (
  <span className={`inline-flex items-center gap-1 font-extrabold tracking-tight leading-none ${tone === "light" ? "text-white" : "text-primary"} ${className}`}>
    <span className="text-[1.75rem]">admastr</span>
    <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true" className="mt-1">
      <path d="M8 1 L2 19" stroke="hsl(var(--accent))" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M18 1 L12 19" stroke="hsl(var(--accent))" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  </span>
);

export default Logo;
