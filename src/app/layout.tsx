import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

export const metadata: Metadata = {
  title: "AL-IHSAN APP — Ma'had Putra MAN 1 Jember",
  description:
    "Sistem Monitoring & Jurnal Santri Ma'had Putra Al-Ihsan MAN 1 Jember",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
