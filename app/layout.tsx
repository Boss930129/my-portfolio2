import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adrian Misiak | AI Expert & Full-Stack Developer",
  description:
    "AI Expert & Full-Stack Developer — AI SaaS, agents, and automation. I help businesses turn ideas into scalable AI-powered products from MVP to production-ready SaaS.",
  keywords: [
    "Full Stack Developer",
    "AI Developer",
    "React",
    "Next.js",
    "Python",
    "Node.js",
    "AI Agents",
    "Automation",
    "Generative AI",
    "PostgreSQL",
    "MongoDB",
    "AWS",
  ],
  authors: [{ name: "Adrian Misiak" }],
  openGraph: {
    title: "Adrian Misiak | AI Expert & Full-Stack Developer",
    
    description:
      "Senior full-stack developer with strong experience in AI systems, automation, and modern web apps. Next.js, React, Python, Node.js, and AI pipelines.",
    type: "website",
  },
  
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
          {/* <link rel="shortcut icon" href={favicon} /> */}
          <link rel="shortcut icon" href="/My photo.png" />
      </head>
      <body className="font-sans">
          {/* Global SVG glow filter for neon gradient borders */}
          <svg width="0" height="0" aria-hidden="true" style={{ position: "fixed" }}>
            <defs>
              <filter id="flip-glow" x="-0.25" y="-0.25" width="1.5" height="1.5">
                <feComponentTransfer>
                  <feFuncA type="table" tableValues="0 2 0" />
                </feComponentTransfer>
                <feGaussianBlur stdDeviation="2" />
                <feComponentTransfer result="rounded">
                  <feFuncA type="table" tableValues="-2 3" />
                </feComponentTransfer>
                <feMorphology operator="dilate" radius="3" />
                <feGaussianBlur stdDeviation="6" />
                <feBlend in="rounded" result="glow" />
                <feComponentTransfer in="SourceGraphic">
                  <feFuncA type="table" tableValues="0 0 1" />
                </feComponentTransfer>
                <feBlend in2="glow" />
              </filter>
            </defs>
          </svg>
          {children}
        </body>
    </html>
  );
}
