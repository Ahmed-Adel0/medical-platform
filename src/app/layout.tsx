import './globals.css';

// This root layout is required by Next.js but the real layout
// (with <html lang> and <body>) lives in [locale]/layout.tsx.
// We still need <html> and <body> here to satisfy the framework.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
