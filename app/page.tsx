import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Process from "./components/Process";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Marquee />
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <About />
        <Process />
      </main>
      <Footer />
    </>
  );
}
