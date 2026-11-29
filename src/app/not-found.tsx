import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24">
      <p className="font-mono text-sm text-subtle">404</p>
      <h1 className="mt-2 text-3xl font-semibold">Nothing here.</h1>
      <p className="mt-4 text-muted">
        This page doesn&apos;t exist (anymore).{" "}
        <Link href="/" className="link">
          Back to the start
        </Link>
        .
      </p>
    </div>
  );
}
