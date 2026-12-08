import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 text-center px-4">
      <div className="flex flex-col items-center gap-2">
        <span className="text-8xl font-bold text-myblue">404</span>
        <h1 className="text-2xl font-semibold text-gray-800">Page not found</h1>
        <p className="text-sm text-gray-400 max-w-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/"
          className="btn rounded-full bg-myblue hover:bg-blue-700 text-white border-none px-6"
        >
          Go Home
        </Link>
        <Link
          href="/local-healthcare"
          className="btn rounded-full bg-mylightblue hover:bg-gray-200 text-myblue border-none px-6"
        >
          Find Healthcare
        </Link>
      </div>
    </div>
  );
}
