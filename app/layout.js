import "./globals.css";

export const metadata = {
  title: "AcePro Landing",
  description: "Landing Page for AcePro",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
