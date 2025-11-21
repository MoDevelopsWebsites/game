import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Motion Interactions Demo',
  description: 'Framer Motion animations and interactions showcase',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
