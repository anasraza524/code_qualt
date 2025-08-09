import './globals.css';

export const metadata = {
  title: 'CodeQualt - Code Quality MVP',
  description: 'AST-based code quality transformer (accessibility, SEO, semantic HTML) - MVP'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html >
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <div className="max-w-6xl mx-auto py-8 px-4">{children}</div>
      </body>
    </html>
  );
}
