import { HiCalendar, HiArrowDown } from "react-icons/hi";
import Image from "next/image";

export default function HeroAction() {
  return (
    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative">
      
      {/* Wrapper RELATIVE + GROUP */}
      <div className="relative group mb-10 md:mb-0">
        
        {/* Bouton principal */}
        <button className="
          inline-flex items-center gap-2 rounded-xl
          bg-linear-to-r from-[#71DDAE] to-[#2A9D7A]
          px-6 py-3 text-zinc-900 font-semibold
          transition-all duration-300 ease-out
          group-hover:-translate-y-1
          group-hover:shadow-[0_10px_30px_rgba(113,221,174,0.35)]
          cursor-pointer relative z-10
        ">
          <HiCalendar className="text-lg transition-transform duration-300 group-hover:rotate-6" />
          Prendre RDV
        </button>

        {/* Image décorative */}
        <div className="
          absolute -bottom-14 -left-10 z-0
          transition-all duration-300 ease-out
          group-hover:-translate-y-2
          group-hover:rotate-3
          group-hover:scale-105 
        ">
          <Image
            src="/3_Un_Ptit_Click.png"
            alt="Décoration rendez-vous"
            width={140}
            height={140}
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Bouton secondaire */}
      <button className="
        inline-flex items-center gap-2 rounded-xl
        border border-emerald-400 px-6 py-3
        text-emerald-400 font-semibold
        transition-all duration-300
        hover:bg-emerald-400 hover:text-zinc-900
        hover:-translate-y-0.5
        hover:shadow-md
        cursor-pointer
      ">
        Découvrir nos projets
        <HiArrowDown className="text-lg" />
      </button>
    </div>
  );
}
