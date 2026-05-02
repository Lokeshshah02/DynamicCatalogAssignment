export interface ItemProp {
  label: string;
  value: string;
}

export interface Product {
  itemname: string;
  category: string;
  image: string;
  itemprops: ItemProp[];
}

export type Category = string;

export interface CatalogContextType {
  products: Product[];
  categories: Category[];
  loading: boolean;
  error: string | null;
}
