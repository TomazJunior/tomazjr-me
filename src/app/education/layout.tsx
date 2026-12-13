import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Master's in Software Design with Artificial Intelligence (TUS) and earlier degrees in systems analysis and mobile computing.",
  alternates: { canonical: "/education" },
};

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
