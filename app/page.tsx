import SmoothScroll from "@/components/smooth-scroll";
import AmbientBg from "@/components/ambient-bg";
import Nav from "@/components/nav";
import HeroRoom from "@/components/hero-room";
import HeroTransition from "@/components/hero-transition";
import Territorios from "@/components/territorios";
import Casos from "@/components/casos";
import ImplementacionIA from "@/components/implementacion-ia";
import SistemasContenido from "@/components/sistemas-contenido";
import Proceso from "@/components/proceso";
import Formacion from "@/components/formacion";
import MarqueeMarcas from "@/components/marquee-marcas";
import Contacto from "@/components/contacto";

export default function Home() {
  return (
    <main className="relative w-full">
      <SmoothScroll />
      <AmbientBg />
      <Nav />
      <HeroRoom />
      <HeroTransition />
      <Formacion />
      <Territorios />
      <Casos />
      <ImplementacionIA />
      <SistemasContenido />
      <Proceso />
      <MarqueeMarcas />
      <Contacto />
    </main>
  );
}
