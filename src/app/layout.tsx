import type { Metadata } from 'next';

import { AppShell } from '@/components/app-shell';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'ProductLens',
  description: 'AI-powered Reddit product review analysis built with Next.js, Supabase, and OpenAI.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
