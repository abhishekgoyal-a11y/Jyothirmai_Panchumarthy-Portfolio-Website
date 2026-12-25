import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://jyothirmai-panchumarthy.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Jyothirmai Panchumarthy | QA & Quality Engineering Leader | AI-Driven Testing · Accessibility · Agile",
    template: "%s | Jyothirmai Panchumarthy",
  },
  description:
    "Portfolio of Jyothirmai Panchumarthy — QA & Quality Engineering Leader with 15+ years at Thomson Reuters ONESOURCE Income Tax. Expert in Cypress / Playwright automation, AI-driven testing (TestTrigger, GitHub Copilot, Agentic AI), WCAG accessibility, OWASP ZAP security, and Agile / Scrum leadership.",
  keywords: [
    "Jyothirmai Panchumarthy",
    "QA Leader",
    "Quality Engineering Manager",
    "Associate QA Manager",
    "Test Automation",
    "Cypress",
    "Playwright",
    "TestTrigger",
    "AI-Driven UI Automation",
    "AI-Assisted Test Automation",
    "GitHub Copilot",
    "GenAI",
    "Agentic AI",
    "MCP",
    "n8n",
    "WCAG",
    "Accessibility Testing",
    "US Accessibility Standards",
    "Canada Accessibility Standards",
    "OWASP ZAP",
    "Security Testing",
    "Postman",
    "FitNesse",
    "Azure DevOps",
    "Azure Test Plans",
    "JIRA",
    "Visual Studio",
    "Agile Scrum",
    "Scrum Master",
    "ONESOURCE Income Tax",
    "Thomson Reuters",
    "Tax Compliance",
    "Hyderabad",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Jyothirmai Panchumarthy | QA & Quality Engineering Leader",
    description:
      "Portfolio of Jyothirmai Panchumarthy — 15+ years in enterprise QA leadership, Cypress / Playwright, TestTrigger, GitHub Copilot Agentic AI, and WCAG accessibility.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Jyothirmai Panchumarthy | QA & Quality Engineering Leader",
    description:
      "Enterprise QA leadership — Cypress / Playwright, AI-driven testing, WCAG, OWASP ZAP.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "QA & Quality Engineering Leader",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Thomson Reuters — ONESOURCE Income Tax",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sri Krishnadevaraya University",
  },
  knowsAbout: [
    "QA Leadership",
    "Quality Engineering Strategy",
    "Test Automation",
    "Cypress",
    "Playwright",
    "TestTrigger",
    "AI-Driven UI Automation",
    "GitHub Copilot",
    "Agentic AI",
    "MCP",
    "GenAI",
    "WCAG Accessibility",
    "OWASP ZAP",
    "Postman",
    "FitNesse",
    "Azure DevOps",
    "Azure Test Plans",
    "Agile Scrum",
    "Scrum Master",
    "ONESOURCE Income Tax",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
