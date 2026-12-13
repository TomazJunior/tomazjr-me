import type { Metadata } from "next";
import { Terminal, TabBar, StatusBar, Sidebar } from "@/components/layout";
import { TabsProvider } from "@/contexts/TabsContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SidebarProvider } from "@/contexts/SidebarContext";
import "./globals.css";

const siteTitle = "Tomaz Junior | Senior Software Engineer";
const siteDescription =
  "Senior Software Engineer at HubSpot with 20+ years of experience. I build and run my own web products, including Moment Recap, LinkProfile and Anota Jurídico, with AI in the product and in the workflow.";

// Runs before first paint so a returning geek-mode visitor does not see the
// light colours flash. Mirrors readInitialTheme in ThemeContext.tsx.
const themeInitScript = `(function(){try{var m=new URLSearchParams(location.search).get("mode");if(m!=="geek"&&m!=="regular"){m=localStorage.getItem("portfolio-theme")}if(m==="geek"||m==="regular"){document.documentElement.setAttribute("data-theme",m)}}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase: new URL("https://tomazjr.me"),
  title: { default: siteTitle, template: "%s | Tomaz Junior" },
  description: siteDescription,
  keywords: [
    "Tomaz Junior",
    "Software Engineer",
    "HubSpot",
    "Full Stack Developer",
    "Web Developer",
    "AI Engineer",
    "LLM Integration",
    "AI Agents",
    "Claude Code",
    "Moment Recap",
    "LinkProfile",
    "Anota Jurídico",
    "Dublin",
  ],
  authors: [{ name: "Tomaz Junior" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    url: "https://tomazjr.me",
    siteName: "Tomaz Junior",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tomaz Junior - Senior Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tomaz Junior",
    jobTitle: "Senior Software Engineer II",
    worksFor: {
      "@type": "Organization",
      name: "HubSpot",
    },
    url: "https://tomazjr.me",
    sameAs: [
      "https://www.linkedin.com/in/tomaz-junior/",
      "https://github.com/TomazJunior",
    ],
    knowsAbout: [
      "React",
      "TypeScript",
      "Node.js",
      "Java",
      "AWS",
      "Software Engineering",
      "Large Language Models",
      "AI Agents",
      "Retrieval-Augmented Generation",
      "Model Context Protocol",
      "AI-Assisted Software Development",
    ],
  };

  return (
    <html lang="en" data-theme="regular" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <SidebarProvider>
            <TabsProvider>
              <Terminal>
                <div className="flex flex-1 overflow-hidden">
                  <Sidebar />
                  <div className="flex flex-col flex-1 overflow-hidden">
                    <TabBar />
                    <main className="flex-1 overflow-auto">{children}</main>
                  </div>
                </div>
                <StatusBar />
              </Terminal>
            </TabsProvider>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
