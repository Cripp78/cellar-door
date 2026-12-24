import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SITE_URL } from "@/lib/site-url";
import { isSingleUserMode } from "@/lib/single-user";

export const metadata: Metadata = {
  title: "Cripp Drinks",
  description: "Private cellar & drinks collection.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Cripp Drinks",
    description: "Private cellar & drinks collection.",
    url: SITE_URL,
    type: "website",
  },
};

export default function Page() {
  if (isSingleUserMode()) {
    redirect("/cellar");
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-zinc-100 px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            Cripp <span className="text-[#1D5D8B]">Drinks</span>
          </h1>
          <p className="text-zinc-400 text-sm">
            Private cellar &amp; drinks collection.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-md bg-[#1D5D8B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#174b70] transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>

      <footer className="absolute bottom-6 text-xs text-zinc-600">
        crippdrinks.cloud.run
      </footer>
    </main>
  );
}
