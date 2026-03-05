import { CatalogEditorialItem } from "@/types/catalog";

type EditorialCellProps = {
    item: CatalogEditorialItem;
};

export default function EditorialCell({ item }: EditorialCellProps) {
    return (
        <div className="relative flex aspect-[3/4] items-center justify-center bg-white px-6 text-center">
            <h2 className="text-xl font-medium leading-snug tracking-tight text-gray-900 md:text-2xl lg:text-3xl">
                {item.text}
            </h2>
        </div>
    );
}
