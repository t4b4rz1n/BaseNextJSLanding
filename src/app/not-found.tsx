import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <h1 className="text-8xl font-bold text-primary">404</h1>
      <h2 className="text-2xl font-semibold">Page Not Found</h2>
      <p className="text-base-content/70">
        The page you are looking for does not exist.
      </p>
      <Link href="/" className="btn btn-primary">
        Go Home
      </Link>
    </div>
  );
}
