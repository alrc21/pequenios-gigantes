import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import QuienesSomos from "@/components/sections/QuienesSomos";
import QuePretendemos from "@/components/sections/QuePretendemos";
import Organizacion from "@/components/sections/Organizacion";
import QueOfrecemos from "@/components/sections/QueOfrecemos";
import Galeria from "@/components/sections/Galeria";
import Ubicacion from "@/components/sections/Ubicacion";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <QuienesSomos />
        <QuePretendemos />
        <Organizacion />
        <QueOfrecemos />
        <Galeria />
        <Ubicacion />
      </main>
      <Footer />
    </>
  );
}
