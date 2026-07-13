import { Link } from "@tanstack/react-router";

export function Brand({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sz = size === "lg" ? "text-fluid-2xl" : size === "sm" ? "text-fluid-sm" : "text-fluid-lg";
  return (
    <Link
      to="/"
      className={`mono font-bold tracking-[0.2em] ${sz} text-foreground hover:text-glow transition-all`}
      aria-label="UNSAID home"
    >
      UNSAID
    </Link>
  );
}
