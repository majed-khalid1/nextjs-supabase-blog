import { Suspense } from "react";
import UserContent from "../components/userContent";
import Link from "next/link";
const HomePage = async () => {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-[#EFF6FF] px-6 py-8 lg:rounded-3xl lg:p-16">
        <h1 className="max-w-[760px] text-[34px] leading-[38px] font-bold text-slate-900 lg:text-[56px] lg:leading-[60px]">
          What I&apos;m learning as a software engineer
        </h1>

        <p className="mt-4 max-w-[550px] text-base leading-[25px] text-slate-600 lg:text-lg lg:leading-7">
          Practical notes on Next.js, Supabase, and the problems I solve while
          building and deploying web apps.
        </p>

        <Link
          href="/posts"
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-[10px] bg-[#1D4ED8] px-4 font-semibold text-white hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          Browse posts <span aria-hidden="true">→</span>
        </Link>
      </section>
      <Suspense fallback={<p>Loading...</p>}>
        <UserContent />
      </Suspense>
    </div>
  );
};

export default HomePage;
