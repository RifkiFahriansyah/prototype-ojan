import Image from "next/image";

export default function HeroBanner() {
    return (
        <section className="relative h-[50vh] w-full overflow-hidden md:h-[65vh] lg:h-[75vh]">
            <Image
                src="/images/hero/herotriplecomp.png"
                alt="Spring Summer Collection — editorial fashion scene"
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />
            {/* Lower the dark tint so the image is brighter and stronger */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Gradient overlay for smooth transition to the next section */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/50" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/30 to-transparent pointer-events-none" />

            {/* Text overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center drop-shadow-2xl">
                <p className="text-[12px] font-bold uppercase tracking-[0.3em] text-white">
                    Pria Solo 2026
                </p>
                <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-7xl">
                    Kelas 2 Belas IPA 1
                </h1>
                <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-white/95">
                    Wibu Hengker Tzy
                </p>
            </div>
        </section>
    );
}
