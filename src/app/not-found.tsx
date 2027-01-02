"use client";

import Link from "next/link";

export default function PageNotFound() {
  return (
    <main className="h-dvh w-full overflow-hidden flex items-center justify-center px-4">
      <div className="w-full text-center">
        <h1 className="text-6xl sm:text-7xl font-bold">404</h1>
        <h2 className="mt-3 text-xl sm:text-2xl font-semibold">
          Page not found
        </h2>
        <p className="mt-2 text-gray-500 text-sm sm:text-base max-w-sm mx-auto">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link
          href="/"
          className="inline-block mt-6 bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium"
        >
          Back To Home
        </Link>
      </div>
    </main>
  );
}
