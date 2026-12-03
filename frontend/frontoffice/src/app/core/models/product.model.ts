export interface Product {
    id: number;
    sku: string;
    title: string;
    description: string;
    urlKey: string;
    imageUrl: string | null;
    price: number;
    currency: string;
}
