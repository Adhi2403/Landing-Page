import type { Metadata } from "next";
import Providers from "./providers";
import "@/index.css";

export const metadata: Metadata = {
  title: "SolidSuite",
  description: "SolidSuite immersive landing and product pages",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
