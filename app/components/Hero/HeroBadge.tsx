import Image from "next/image";

export default function HeroBadge() {
  return (
    <div className="flex justify-center">
      <span className="inline-flex items-center gap-3 rounded-full bg-white py-2 px-5 md:px-10 md:py-4 text-sm md:text-3xl font-semibold text-zinc-900 shadow-md">
        <Image
          src="/2_Logo_Bulle.png"
          alt="Logo création site web"
          width={56}
          height={56}
          className="object-contain"
          priority
        />
        <span>CRÉER UN SITE WEB <span className="underline">VRAIMENT </span> UNIQUE</span>
      </span>
    </div>
  );
}
