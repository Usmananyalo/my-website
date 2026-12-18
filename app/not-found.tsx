import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <PageTitle>Page not found</PageTitle>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground">
        This page does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-accent px-5 py-3 font-medium text-background hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Go to the homepage
      </Link>
    </>
  );
}
