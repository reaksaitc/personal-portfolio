import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIN Rasy | Portfolio",
  description:
    "Full-stack developer and intelligent-systems builder. Software, data and AI engineering portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')==='light'?'light':'dark'}catch{}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
