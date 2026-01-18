export default function HeroTitle() {
  return (
    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
      Votre <span className="text-[#71DDAE]">site</span> doit <span className="text-[#71DDAE]">donner envie </span> de{" "}
      <span className="text-[#71DDAE]"> rester</span>,
      <br className="hidden sm:block" /> pas de <span className="line-through text-[#71DDAE]">revenir</span>{" en "}
      <span className="line-through text-[#71DDAE]"> arrière</span>.
    </h1>
  );
}
