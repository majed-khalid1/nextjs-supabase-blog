import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export default async function LatestPosts() {
  const supabase = await createClient();

  const { data: posts, error } = await supabase
    .from("posts")
    .select("id, title, body")
    .order("id", { ascending: false })
    .limit(3);

  if (error) {
    return <p className="text-slate-600">Couldn’t load the latest posts.</p>;
  }

  if (!posts?.length) {
    return null;
  }

  return (
    <section aria-labelledby="latest-posts-heading">
      <h2
        id="latest-posts-heading"
        className="mb-4 text-2xl font-bold text-slate-900"
      >
        Latest posts
      </h2>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.id} className="rounded-2xl border border-slate-300 p-5">
            <h3 className="text-lg font-semibold">
              <Link
                href={`/posts/${post.id}`}
                className="text-slate-900 hover:text-[#1D4ED8] hover:underline"
              >
                {post.title}
              </Link>
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
              {post.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
