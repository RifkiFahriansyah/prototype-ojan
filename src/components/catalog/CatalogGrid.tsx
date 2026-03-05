import { CatalogItem } from "@/types/catalog";
import ImageCard from "./ImageCard";
import EditorialCell from "./EditorialCell";

type CatalogGridProps = {
    items: CatalogItem[];
};

export default function CatalogGrid({ items }: CatalogGridProps) {
    return (
        <div className="grid grid-cols-2 border-t border-l border-gray-200 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {items.map((item, index) => (
                <div key={item.id} className="border-r border-b border-gray-200">
                    {item.type === "image" ? (
                        <ImageCard item={item} priority={index < 4} />
                    ) : (
                        <EditorialCell item={item} />
                    )}
                </div>
            ))}
        </div>
    );
}
