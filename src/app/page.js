import { Grain } from "@/components/Shared";
import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Faq from "@/components/Faq";
import Guide from "@/components/Guide";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import {
  Trust,
  FilterLine,
  Experience,
  Investment,
  About,
  Review,
  Press,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Grain />
      <Intro />
      <Nav />
      <main>
        <Hero />
        <Trust />
        <FilterLine />
        <Work />
        <Experience />
        <Investment />
        <About />
        <Review />
        <Press />
        <Faq />
        <Guide />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
