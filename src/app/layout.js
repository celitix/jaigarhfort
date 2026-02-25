import { Geist, Geist_Mono, Gentium_Plus, Raleway, Iceberg } from "next/font/google";
import "./globals.css";
// import Navbar from "@/app/components/navbar";
import Navbar from "@/app/components/newnav";
import Footer from "@/app/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  weight: ["400", "500", "600", "700"],
});

const iceberg = Iceberg({
  subsets: ["latin"],
  variable: "--font-iceberg",
  weight: ["400",],
});

const gentium = Gentium_Plus({
  subsets: ["latin"],
  variable: "--font-gentium",
  weight: ["400", "700"],
});

export const metadata = {
  title: "Jaigarh Fort | Forts In India | Rajasthan Fort | Forts Of Rajasthan",
  description: "The Jaigarh fort and other forts of Rajasthan. we take you to the forts in India and their wonderful charm. See here for more about rajasthan jaigarh fort ..",
  alternates: {
    canonical: "https://www.jaigarhfort.com/",
  },
   icons: {
    icon: [
      { url: '/jaigarh-fort-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/jaigarh-fort-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/jaigarh-fort-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${gentium.variable} ${raleway.variable} ${iceberg.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
