import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <p className="text-sm font-medium tracking-[0.15em] uppercase text-[#6b7280] dark:text-[#9ca3af] mb-4">
        404
      </p>
      <h1 className="text-3xl font-semibold text-[#111] dark:text-[#fafaf8] mb-4">
        Page not found
      </h1>
      <p className="text-[#6b7280] dark:text-[#9ca3af] mb-8 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center h-10 px-5 rounded-lg bg-[#111] text-[#fafaf8] text-sm font-medium hover:bg-[#1a1a1a] transition-colors dark:bg-[#fafaf8] dark:text-[#111] dark:hover:bg-[#e5e5e5]"
      >
        Back to Home
      </Link>
    </main>
  );
}
