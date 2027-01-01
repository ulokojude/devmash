import Link from "next/link"

export default function PageNotFound () {
  return (
    <main className="min-h-screen w-full flex items-center justify-content px-4">
      <div className="w-full text-center">
        <h1 className="text-6xl sm:text-7xl font-bold">404</h1>

        <h2 className="mt-3 text-xl sm:text-2xl font-semibold">
          Page not found
        </h2>

        <p className="mt-2 text-gray-500 text-sm sm:text-base max-w-sm mx-auto">
          Sorry, the page you are loking for does not exist.
        </p>

        <Link
          href="/"
          className="inline-block mt-6 bg-black text-white px-3 rounded-full text-sm font-medium"
        >
          Go back home
        </Link>

      </div>
    </main>
  );
}