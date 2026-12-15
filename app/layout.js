import "./globals.css";

export const metadata = {
  title: "LeatherCraft | Thoughtfully Crafted Leather Goods",
  description:
    "Explore LeatherCraft's curated collection of leather wallets, card holders and everyday essentials. Enquire about retail and bulk orders.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "LeatherCraft | Thoughtfully Crafted Leather Goods",
    description: "Explore our leather goods collection and enquire with our team.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
