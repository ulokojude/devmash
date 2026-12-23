import { FollowView } from "@/components/FollowView";

type FollowTab = "followers" | "following";

export default async function UserFollowPage({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { username } = await params;
  const { tab } = await searchParams;

  const initialTab: FollowTab = tab === "following" ? "following" : "followers";

  return (
    <FollowView
      initialUsername={decodeURIComponent(username)}
      initialTab={initialTab}
    />
  );
}
