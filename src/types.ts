export type Category = 'cameras' | 'plan' | 'sensors' | 'protection';

export interface Variant {
    id: string;
    label: string;
    swatchImg: string;
}

export interface Product {
    id: string;
    category: Category;
    title: string;
    description?: string;
    image: string;
    learnMoreUrl?: string;
    badge?: string;
    price: number;
    comparePrice?: number;
    priceUnit?: '/mo';
    variants?: Variant[];
    hasControl: boolean;
    defaultQty?: number;
}

export interface Step {
    id: string;
    stepNumber: number;
    title: string;
    icon: string;
    productIds: string[];
}