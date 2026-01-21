import type { Metadata, Viewport } from "next";
import "./globals.scss";
const siteConfig = require("./site-config.json");

export const metadata: Metadata = {
    title: `${siteConfig.company}: ${siteConfig.tagline}`,
    description: `${siteConfig.company}, upcoming events and social links`,
    manifest: '/manifest.webmanifest',
    icons: {
        icon: '/favicon/favicon.png',
        shortcut: '/favicon/shortcut-icon.png',
        apple: '/favicon/apple-touch-icon.png',
    },
};

export const viewport: Viewport = {
    themeColor: '#D1E8C6',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
}

export default function RootLayout({
    children,
}: Readonly<{children: React.ReactNode}>) {
    return (
        <html lang="en">
        <body>{children}</body>
        </html>
    );
}
