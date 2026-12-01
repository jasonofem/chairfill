import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chairfill — Every patient enquiry answered in 60 seconds",
  description:
    "Chairfill answers missed calls, web forms, texts, Facebook and Instagram messages for independent dental clinics within 60 seconds, books the appointment, sends reminders and follows up on no-shows. Try a free 7-day pilot.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('chairfill-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
