import "@fontsource/dm-mono/300.css";
import "@fontsource/dm-mono/400.css";
import "../assets/styles/index.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { DarkModeProvider } from "../context/DarkmodeProvider";

export const metadata = {
  title: "Ehrvayn Rayven | Portfolio",
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png", sizes: "256x256" },
    ],
    apple: [{ url: "/apple-touch.png" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Pirata+One&family=Pixelify+Sans:wght@400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="dark">
        <DarkModeProvider>{children}</DarkModeProvider>
      </body>
    </html>
  );
}
