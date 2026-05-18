import type { Metadata } from "next";
import { readSiteConfig } from "@/lib/site-config/server";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "adidas Product Page",
  description: "Replica study of an adidas product page header and menu.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = await readSiteConfig();

  return (
    <html lang="pt-BR">
      <head>
        {config.globalScripts.map((script, index) => (
          <script
            dangerouslySetInnerHTML={{ __html: script }}
            key={`${index}-${script.length}`}
          />
        ))}
      </head>
      <body className="yarn" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
