// React
import { FC, JSX } from "react";

// Next
import type { Metadata } from "next";

// HOC
import DelayWrapper from "@/shared/hoc/delay-wrapper/delay-wrapper";

// Styles
import "./globals.css";

// Metadata
export const metadata: Metadata = {
  title: "IgniteBox - Coming Soon",
  description: "Think Outside the Box, Ignite Innovation.",
  openGraph: {
    images: [
      {
        url: '/images/IgniteBox.png',   // Your Open Graph image URL here
        width: 1200,                   // Recommended size for OG images
        height: 630,
        alt: 'IgniteBox - Coming Soon',
        type: 'image/png'
      }
    ]
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico' },
      { url: '/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/favicon/apple-touch-icon.png',
  },
  manifest: '/favicon/site.webmanifest'
};

type RootLayoutProps = {
  children: React.ReactNode;
};

const RootLayout: FC<Readonly<RootLayoutProps>> = ({
  children,
}: Readonly<RootLayoutProps>): JSX.Element => {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased font-clash"
      >
        <DelayWrapper>
          {children}
        </DelayWrapper>
      </body>
    </html>
  );
}

export default RootLayout;