export type CatalogImageItem = {
    id: number;
    type: "image";
    title: string;
    image: string;
    href: string;
};

export type CatalogEditorialItem = {
    id: number;
    type: "editorial";
    text: string;
};

export type CatalogItem = CatalogImageItem | CatalogEditorialItem;
