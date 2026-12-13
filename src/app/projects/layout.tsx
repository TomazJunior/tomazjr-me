import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web products and sites built by Tomaz Junior: Moment Recap, Anota Jurídico, LinkProfile and SweetDuo.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
