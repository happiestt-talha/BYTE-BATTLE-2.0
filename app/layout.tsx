import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Bebas_Neue, Baloo_2, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
})

const bebas = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-bebas",
  weight: "400",
})

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-accent",
  weight: ["700", "800"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Byte Battle 2.0 - Competitive Tech Event",
  description:
    "Experience the ultimate competitive tech event featuring coding challenges, app development, and creative competitions. December 12-15, 2025.",
  generator: "v0.app",
  keywords: "hackathon, coding competition, tech event, app development, students",
  openGraph: {
    title: "Byte Battle 2.0",
    description: "The ultimate competitive tech event for students",
    type: "website",
    url: "https://bytebattle.tech",
    images: [
      {
        url: "/hero-banner.jpg",
        width: 1920,
        height: 1080,
        alt: "Byte Battle 2.0 Hero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Byte Battle 2.0",
    description: "The ultimate competitive tech event",
    images: ["/hero-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Event",
              name: "Byte Battle 2.0",
              description:
                "Competitive tech event featuring coding challenges, app development, and creative competitions",
              startDate: "2025-12-12",
              endDate: "2025-12-15",
              eventStatus: "EventScheduled",
              eventAttendanceMode: "OfflineEventAttendanceMode",
              location: {
                "@type": "Place",
                name: "Department of Information Technology, XYZ Engineering College",
                address: {
                  "@type": "PostalAddress",
                  addressCountry: "IN",
                },
              },
              organizer: {
                "@type": "Organization",
                name: "Tech-Titans IT Society",
                url: "https://bytebattle.tech",
              },
            }),
          }}
        />
        <meta name="theme-color" content="#022049" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body
        className={`${playfair.variable} ${bebas.variable} ${baloo.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
