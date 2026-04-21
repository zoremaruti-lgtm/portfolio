import "./globals.css";

export const metadata = {
  title: "Sachin Portfolio",
  description: "Professional Developer Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white antialiased">
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}