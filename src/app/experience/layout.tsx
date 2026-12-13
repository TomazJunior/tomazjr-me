import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "20+ years of software engineering: HubSpot, Accenture, DistantJob and more, from Fortaleza to Dublin.",
  alternates: { canonical: "/experience" },
};

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
