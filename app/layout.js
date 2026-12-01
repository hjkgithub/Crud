
import "./globals.css";

export const metadata = {
  title: "My CRUD App",
  description: "A simple text saving application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: "Arial, sans-serif",
        background: "#f8fafc"
      }}>
        {children}
      </body>
    </html>
  );
}

