import type { Metadata } from "next";
import "./globals.css";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `${PROFILE.name} | ${PROFILE.title}`,
  description: PROFILE.summary,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')==='dark'?'dark':'light'}catch{}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
