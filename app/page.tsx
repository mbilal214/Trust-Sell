"use client";

// app/page.tsx
import Navbar from "./components/Dashboard/Navbar";
import MarketplaceSlider from "./components/Dashboard/Feature";
import TopCategories from "./components/Dashboard/Topcategories";
import TopPicks from "./components/Dashboard/Toppicks";
import NewEndorsement from "./components/Dashboard/Newendorsement";
import DownloadAppSection from "./components/Dashboard/Downloadappsection";
import Footer from "./components/Dashboard/Footer";




export default function HomePage() {
  return (
    <main>
      <Navbar />
      <MarketplaceSlider/>
      <TopCategories/>
      <TopPicks/>
      <NewEndorsement/>
      <DownloadAppSection/>
      <Footer/>|

    </main>
  );
}
