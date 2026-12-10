import { Suspense } from "react";
import UserContent from "../components/userContent";
import Link from "next/link";
import LatestPosts from "@/components/latestPoast";

const HomePage = async () => {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-[#EFF6FF] px-6 py-8 lg:rounded-3xl lg:p-12">
        <h1 className="text-[32px] font-bold leading-tight text-slate-900 lg:text-[48px]">
          Welcome to my blog 👋
        </h1>

        <div className="mt-4 max-w-[700px] space-y-3 text-base leading-7 text-slate-600 lg:text-lg">
          <p>
            I&apos;m{" "}
            <Link
              href="https://majedk.com"
              target="_blanck"
              className="font-semibold text-blue-700 hover:underline"
            >
              Maged Khalid
            </Link>
            , a Software Engineering student at the University of Jeddah. I
            created this blog to document my journey, share what I learn, and
            help others through my experiences.
          </p>

          <p>
            Have something worth sharing? You&apos;re welcome to write your own
            post here.
          </p>
        </div>

        <Link
          href="/posts"
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-[10px] bg-[#1D4ED8] px-5 font-semibold text-white hover:bg-[#1E40AF]"
        >
          Browse posts <span aria-hidden="true">→</span>
        </Link>
      </section>

      <Suspense fallback={<p>Loading...</p>}>
        <LatestPosts />
      </Suspense>

      <Suspense fallback={<p>Loading...</p>}>
        <UserContent />
      </Suspense>
    </div>
  );
};

export default HomePage;
