import Image from "next/image";
import Header from "../componets/Header";
import Footer from "../componets/Footer";
import Search from "../componets/Search";
import Gamelist from "../componets/Gamelist";
import { Hero } from "../componets/Home/Hero";

export default function Home() {
  return (
    <div className="px-5 sm:px-7 md:px-10">
      <Header />
      <Hero />
      <Search />
      <Gamelist />
      <Footer />
    </div>
  );
}
