import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">About</h1>
      <p className="mt-4 text-muted">Content coming soon</p>
    </>
  );
}
