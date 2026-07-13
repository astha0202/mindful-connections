import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useUnsaid } from "@/lib/unsaid/store";

export const Route = createFileRoute("/me")({
  head: () => ({ meta: [{ title: "MY PROFILE · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: Me,
});

function Me() {
  const { me } = useUnsaid();
  return <Navigate to="/profile/$username" params={{ username: me.username }} />;
}
