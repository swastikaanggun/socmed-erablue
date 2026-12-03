import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Erablue Social Intelligence', description: 'Erablue Instagram, TikTok and Threads dashboard' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
