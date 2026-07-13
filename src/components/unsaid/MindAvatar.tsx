import { avatarGradient } from "@/lib/unsaid/utils";
import type { User } from "@/lib/unsaid/types";

export function MindAvatar({
  user, size = 40, className = "",
}: {
  user?: Pick<User, "avatarUrl" | "avatarSeed" | "displayName">;
  size?: number;
  className?: string;
}) {
  if (!user) {
    return (
      <div
        aria-hidden
        className={`rounded-full ${className}`}
        style={{ width: size, height: size, background: "linear-gradient(135deg, #1a1a2a, #0a0a12)" }}
      />
    );
  }
  if (user.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.displayName}
        className={`rounded-full object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }
  const bg = avatarGradient(user.avatarSeed);
  const initials = (user.displayName || "?").slice(0, 2);
  return (
    <div
      aria-label={user.displayName}
      className={`rounded-full flex items-center justify-center text-[10px] tracking-wider text-white/80 mono ${className}`}
      style={{ width: size, height: size, background: bg, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)" }}
    >
      <span style={{ mixBlendMode: "overlay", opacity: 0.9 }}>{initials}</span>
    </div>
  );
}
