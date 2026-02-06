import "./globals.css";
import { Roboto, Work_Sans } from "next/font/google";

export const metadata = {
  title: "SS | Consulting Agency",
  default:"%s | SS",
  description:
    "We craft digital solutions from strategy to execution. Trusted by 10k+ people to build impactful digital experiences.",
  keywords: [
    "digital agency",
    "marketing agency",
    "web development",
    "content marketing",
    "social media marketing",
    "branding",
  ],
  authors: [{ name: "SS Consulting Agency" }],
  creator: "SS Consulting Agency",
  publisher: "SS Consulting Agency",

  openGraph: {
    title: "SS | Consulting Agency",
    description:
      "A passionate team delivering digital solutions that connect, engage, and grow your business.",
    url: "https://yourwebsite.com",
    siteName: "SS Consulting Agency",
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "SS Consulting Agency Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SS | Consulting Agency",
    description:
      "We help brands grow with strategy, design, and performance marketing.",
    images: ["/assets/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },


};

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
});

const worksans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${worksans.variable}`}>
        {children}
      </body>
    </html>
  );
}
