export const metadata = {
  title: "Election Misinformation Desk",
  description: "A page for checking political images that may be fake or recycled.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
