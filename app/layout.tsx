import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OCR 단어 찾기",
  description: "오프라인 카메라 OCR 영어 사전 PWA",
  manifest: "/manifest.json",
  verification: {
    google: "WdxZQ1sGoma51XTaHhrfapOp64txalt2SBACCB7GOCY",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "OCR 단어 찾기",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&icon_names=auto_fix,camera,camera_enhance,close,cloud_off,content_paste,dark_mode,database,delete,download,history,key,light_mode,menu_book,open_in_new,photo_camera,photo_library,public,refresh,search,settings,star,sync,system_update,touch_app,translate,visibility,visibility_off,volume_up&display=block"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var isDark = saved === 'dark';
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                  }
                  var meta = document.createElement('meta');
                  meta.setAttribute('name', 'theme-color');
                  meta.setAttribute('content', isDark ? '#121212' : '#f8f9fa');
                  document.head.appendChild(meta);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
