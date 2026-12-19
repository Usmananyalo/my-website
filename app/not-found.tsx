import type { Metadata } from "next";
import { Button, PageHeader } from "@/components/Editorial";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageHeader title="Page not found" intro={<p>This page does not exist.</p>}>
      <div className="mt-8">
        <Button href="/">Go to the homepage</Button>
      </div>
    </PageHeader>
  );
}
