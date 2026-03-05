import CatalogGrid from "@/components/catalog/CatalogGrid";
import HeroBanner from "@/components/catalog/HeroBanner";
import { catalogData } from "@/data/catalog";

export default function Home() {
  return (
    <>
      <HeroBanner />

      {/* Section intro */}
      <section className="mx-auto max-w-[1800px] px-4 py-16 text-center md:py-24">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gray-400">
          Curated Selection
        </p>
        <h2 className="mt-3 text-2xl font-light tracking-tight text-gray-900 md:text-3xl lg:text-4xl">
          Explore the Collection
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray-500">
          Each piece is thoughtfully designed to embody modern elegance —
          captured here in our editorial lookbook.
        </p>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-[1800px]">
        <CatalogGrid items={catalogData} />
      </section>

      {/* Bottom editorial spacer */}
      <section className="mx-auto max-w-[1800px] px-4 py-20 text-center md:py-28">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gray-400">
          More to discover
        </p>
        <h2 className="mt-3 text-2xl font-light tracking-tight text-gray-900 md:text-3xl">
          Coming Soon
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-500">
          Our next collection explores the intersection of architecture and
          textile — stay tuned.
        </p>
      </section>
    </>
  );
}
