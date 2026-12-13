import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "AI engineering, AI-assisted development, React, TypeScript, Node.js, Java and AWS: the technologies Tomaz Junior works with.",
  alternates: { canonical: "/skills" },
};

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
