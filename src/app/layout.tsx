import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editor & Preview',
  description: 'Rich text editor with live preview',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
