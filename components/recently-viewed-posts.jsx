import { cookies } from "next/headers";
import Link from "next/link";
const RecentlyViewedPosts = async () => {
  const cookiesStore = await cookies();

  const recentlyViewedPosts = cookiesStore.get("RecentlyViewedPosts");

  return (
    <div>
      <h2>Recently Viewed Posts</h2>

      <ul className="space-y-2">
        {recentlyViewedPosts ? (
          JSON.parse(recentlyViewedPosts.value).map((post, index) => (
            <li className="hover:text-blue-700" key={`${post.id}-${index}`}>
              <Link href={`/posts/${post.id}`}>{post.title}</Link>
            </li>
          ))
        ) : (
          <p>No recently viewed posts.</p>
        )}
      </ul>
    </div>
  );
};

export default RecentlyViewedPosts;
