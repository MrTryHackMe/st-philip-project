export type ProductCategory = 'Shirts' | 'Shoes';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  featured: boolean;
  description: string;
  details: string;
  sizes: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'DS Plain Lacoste V-Neck',
    category: 'Shirts',
    price: 100,
    image: '/assets/aistudio/shirt1_a0af8e8d.jpg',
    featured: true,
    description: 'Black cotton polo with a silver half-zip collar. Comfortable for work or casual wear.',
    details: '',
    sizes: ['M', 'L', 'XL', '2XL'],
  },
  {
    id: 2,
    name: 'DS Plain Lacoste V-Neck',
    category: 'Shirts',
    price: 100,
    image: '/assets/aistudio/shirt2_03debc89.jpg',
    featured: true,
    description: 'Cream cotton polo with a gold-tone zip collar. Soft, breathable everyday fit.',
    details: '',
    sizes: ['M', 'L', 'XL', '2XL'],
  },
  {
    id: 3,
    name: 'DS Plain Lacoste V-Neck',
    category: 'Shirts',
    price: 100,
    image: '/assets/aistudio/shirt3_b29e877b.jpg',
    featured: false,
    description: 'White textured polo with black collar trim and zip neck. Neat fit for outings.',
    details: '',
    sizes: ['M', 'L', 'XL', '2XL'],
  },
  {
    id: 4,
    name: "Executive Men's shoes",
    category: 'Shoes',
    price: 350,
    image: '/assets/aistudio/shoe1_ece8e308.jpg',
    featured: true,
    description: 'Black leather lace-up dress shoe with woven side detail and cushioned insole.',
    details: '',
    sizes: ['EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
  },
  {
    id: 5,
    name: "Executive Men's shoes",
    category: 'Shoes',
    price: 350,
    image: '/assets/aistudio/shoe2_d9bff7d8.jpg',
    featured: false,
    description: 'Black formal lace-up shoe with textured leather finish and sturdy sole.',
    details: '',
    sizes: ['EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
  },
  {
    id: 6,
    name: "Executive Men's shoes",
    category: 'Shoes',
    price: 350,
    image: '/assets/aistudio/shoe3_fc73d041.jpg',
    featured: true,
    description: 'Brown leather buckle shoe with patterned side panel for office and events.',
    details: '',
    sizes: ['EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
  },
];

export const CATEGORIES: ProductCategory[] = ['Shirts', 'Shoes'];

export function formatPrice(amount: number): string {
  return `₵${amount.toFixed(2)}`;
}
