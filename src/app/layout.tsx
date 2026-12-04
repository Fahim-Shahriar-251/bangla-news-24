import type { Metadata } from "next";
import { Noto_Serif_Bengali } from "next/font/google";
import "./globals.css"
import HeaderPage from "./components/Header";
import Footer from "./components/Footer";
import MarqueePage from "./components/Marquee";

const notSerifBengali = Noto_Serif_Bengali({
  subsets: ["latin", "bengali"],
});

export const metadata: Metadata = {
  title: "Bangla News 24 | সর্বশেষ বাংলা সংবাদ",
  description: "বাংলাদেশ ও বিশ্বের সর্বশেষ সংবাদ সবার আগে জানুন।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`light ${notSerifBengali.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div>
          <HeaderPage></HeaderPage>
          <MarqueePage></MarqueePage>
        </div>
        {children}
        <Footer></Footer>
      </body>
    </html>
  );
}
