import Image from "next/image";
import Link from "next/link";
import { CatalogImageItem } from "@/types/catalog";

type ImageCardProps = {
    item: CatalogImageItem;
    priority?: boolean;
};

export default function ImageCard({ item, priority = false }: ImageCardProps) {
    return (
        <Link href={item.href} className="group relative block aspect-[3/4] overflow-hidden">
            <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                priority={priority}
                className="object-cover w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
            />
            {/* Title overlay on hover */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
                <div className="bg-gradient-to-t from-black/50 to-transparent px-4 pb-4 pt-12">
                    <span className="text-sm font-light tracking-wide text-white">
                        {item.title}
                    </span>
                </div>
            </div>
        </Link>
    );
}
