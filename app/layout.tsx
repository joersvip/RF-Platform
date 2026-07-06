import type {Metadata} from 'next';
import 'leaflet/dist/leaflet.css'; // Map styles
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'RF Spectrum Intelligence',
  description: 'Web dashboard for RF Spectrum Intelligence Platform',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-neutral-950 text-neutral-50 antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
