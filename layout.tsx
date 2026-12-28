import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Riva Club — A Better Way to Connect',
  description: 'Discover Riva Club and connect with our support team.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
