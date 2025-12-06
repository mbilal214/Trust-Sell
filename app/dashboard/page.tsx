"use client";

// app/page.tsx
import MarketplaceSlider from "../components/Dashboard/Feature";
import TopCategories from "../components/Dashboard/Topcategories";
import TopPicks from "../components/Dashboard/Toppicks";
import NewEndorsement from "../components/Dashboard/Newendorsement";
import DownloadAppSection from "../components/Dashboard/Downloadappsection";
import Footer from "../components/Dashboard/Footer";
import Loginnav from "../components/Dashboard/Loginnav";
import FloatingChat from "../components/Dashboard/FloatingChatButton";


export default function HomePage() {
  return (
    <main>
      <Loginnav />
      <MarketplaceSlider/>
      <TopCategories/>
      <TopPicks/>
      <NewEndorsement/>
      <DownloadAppSection/>
      <Footer/>
      <FloatingChat/>
    </main>
  );
}
