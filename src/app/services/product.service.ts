import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  discount?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      description: 'Smartphone premium con chip A17 Pro y cámara profesional',
      price: 1299,
  image: 'assets/products/iphone-15-pro.svg',
      category: 'Smartphones',
      rating: 4.8,
      reviews: 245,
      inStock: true,
      discount: 10,
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24',
      description: 'Flagship Android con pantalla AMOLED 6.2" 120Hz',
      price: 999,
  image: 'assets/products/samsung-galaxy-s24.svg',
      category: 'Smartphones',
      rating: 4.7,
      reviews: 189,
      inStock: true,
    },
    {
      id: 3,
      name: 'MacBook Pro 16"',
      description: 'Laptop potente para profesionales con M3 Max',
      price: 2499,
  image: 'assets/products/macbook-pro-16.svg',
      category: 'Laptops',
      rating: 4.9,
      reviews: 312,
      inStock: true,
      discount: 15,
    },
    {
      id: 4,
      name: 'iPad Air',
      description: 'Tableta versátil con chip M1 y pantalla 11"',
      price: 599,
  image: 'assets/products/ipad-air.svg',
      category: 'Tablets',
      rating: 4.6,
      reviews: 167,
      inStock: true,
    },
    {
      id: 5,
      name: 'Sony WH-1000XM5',
      description: 'Audífonos inalámbricos con cancelación de ruido activa',
      price: 399,
  image: 'assets/products/sony-wh-1000xm5.svg',
      category: 'Audio',
      rating: 4.8,
      reviews: 423,
      inStock: true,
      discount: 20,
    },
    {
      id: 6,
      name: 'Apple Watch Ultra',
      description: 'Reloj inteligente resistente con GPS incorporado',
      price: 799,
  image: 'assets/products/apple-watch-ultra.svg',
      category: 'Wearables',
      rating: 4.7,
      reviews: 278,
      inStock: true,
    },
    {
      id: 7,
      name: 'Google Pixel 8',
      description: 'Smartphone con cámara impulsada por IA y Tensor',
      price: 799,
  image: 'assets/products/google-pixel-8.svg',
      category: 'Smartphones',
      rating: 4.5,
      reviews: 156,
      inStock: false,
    },
    {
      id: 8,
      name: 'Dell XPS 13',
      description: 'Ultrabook compacto y potente para profesionales',
      price: 1199,
  image: 'assets/products/dell-xps-13.svg',
      category: 'Laptops',
      rating: 4.6,
      reviews: 198,
      inStock: true,
      discount: 5,
    },
    {
      id: 9,
      name: 'AirPods Pro (2ª generación)',
      description: 'Auriculares premium con audio espacial',
      price: 249,
  image: 'assets/products/airpods-pro-2.svg',
      category: 'Audio',
      rating: 4.7,
      reviews: 534,
      inStock: true,
    },
    {
      id: 10,
      name: 'OnePlus 12',
      description: 'Smartphone premium con Snapdragon 8 Gen 3',
      price: 799,
  image: 'assets/products/oneplus-12.svg',
      category: 'Smartphones',
      rating: 4.6,
      reviews: 203,
      inStock: true,
      discount: 8,
    },
    {
      id: 11,
      name: 'Magic Keyboard',
      description: 'Teclado inalámbrico para Mac e iPad',
      price: 199,
  image: 'assets/products/magic-keyboard.svg',
      category: 'Accessories',
      rating: 4.5,
      reviews: 289,
      inStock: true,
    },
    {
      id: 12,
      name: 'Samsung Galaxy Buds Pro',
      description: 'Auriculares inalámbricos con sonido premium',
      price: 229,
  image: 'assets/products/galaxy-buds-pro.svg',
      category: 'Audio',
      rating: 4.4,
      reviews: 421,
      inStock: true,
      discount: 12,
    },
  ];

  constructor() {}

  /**
   * Obtiene todos los productos
   */
  getAllProducts(): Product[] {
    return this.products;
  }

  /**
   * Obtiene productos por categoría
   */
  getProductsByCategory(category: string): Product[] {
    return this.products.filter((p) => p.category === category);
  }

  /**
   * Obtiene un producto por ID
   */
  getProductById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  /**
   * Busca productos por nombre o descripción
   */
  searchProducts(query: string): Product[] {
    const lowerQuery = query.toLowerCase();
    return this.products.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Obtiene las categorías disponibles
   */
  getCategories(): string[] {
    const categories = new Set(this.products.map((p) => p.category));
    return Array.from(categories);
  }

  /**
   * Obtiene productos con descuento
   */
  getDiscountedProducts(): Product[] {
    return this.products.filter((p) => p.discount && p.discount > 0);
  }
}
