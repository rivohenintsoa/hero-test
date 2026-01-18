import HeroBadge from "./HeroBadge";
import HeroTitle from "./HeroTitle";
import HeroSubTitle from "./HeroSubTitle";
import HeroAction from "./HeroAction";

export default function Hero() {
  return (
    <section className="w-full text-center space-y-8 min-h-screen justify-center content-center px-3 bg-[#1c1c1c]">
      <HeroBadge />
      <HeroTitle />
      <HeroSubTitle />
      <HeroAction />
    </section>
  );
}
