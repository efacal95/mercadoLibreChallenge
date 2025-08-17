export interface Price {
  currency: string;
  amount: number;
  decimals: number;
}

export interface Author {
  name: string;
  lastname: string;
}

export interface ProductItem {
  id: string;
  title: string;
  price: Price;
  picture: string;
  condition: string;
  free_shipping: boolean;
}

export interface ProductItemWithDetail extends ProductItem {
  sold_quantity: number;
  description: string;
  category: string[];
  author: Author;
}

export interface SearchResponse {
  categories: string[];
  items: ProductItem[];
}

export interface Author {
  name: string;
  lastname: string;
}

export interface ProductDetail {
  id: string;
  title: string;
  price: Price;
  picture: string;
  condition: string;
  free_shipping: boolean;
  sold_quantity: number;
  description: string;
}

export interface ProductDetailResponse {
  author: Author;
  item: ProductDetail;
}

// Mock completo emulando bdd
export const allProductsMock: ProductItemWithDetail[] = [
  {
    author: {
      name: "Juan1",
      lastname: "Pérez"
    },
    id: "MLA111222",
    title: "iPhone 13 128GB",
    price: {
      currency: "ARS",
      amount: 800000,
      decimals: 0
    },
    picture: "/images/iphone13.jpg",
    condition: "new",
    free_shipping: true,
    category: ["Tecnología", "Celulares", "Smartphones", "Apple"],
    sold_quantity: 23,
    description: "El nuevo iPhone 13 con increíble rendimiento y cámara. Incluye el chip A15 Bionic, sistema de cámara dual de 12MP, y hasta 19 horas de reproducción de video. Disponible en varios colores y capacidades de almacenamiento."
  },
  {
    author: {
      name: "Juan2",
      lastname: "Pérez"
    },
    id: "MLA3334441",
    title: "Samsung Galaxy S22 ",
    price: {
      currency: "ARS",
      amount: 750000,
      decimals: 0
    },
    picture: "/images/samsungS22.jpg",
    condition: "new",
    free_shipping: false,
    category: ["Tecnología", "Celulares", "Smartphones", "Samsung","ClaseA"],
    sold_quantity: 15,
    description: "El Samsung Galaxy S22 combina potencia y elegancia. Equipado con el procesador Exynos 2200, cámara triple de 50MP, y pantalla Dynamic AMOLED 2X de 6.1 pulgadas. Incluye carga inalámbrica y resistencia al agua IP68."
  },
  {
    author: {
      name: "Juan3",
      lastname: "Pérez"
    },
    id: "MLA3334442",
    title: "Samsung Galaxy S22",
    price: {
      currency: "ARS",
      amount: 750000,
      decimals: 0
    },
    picture: "/images/samsungS22.jpg",
    condition: "new",
    free_shipping: false,
    category: ["Tecnología", "Celulares", "Smartphones", "Samsung","ClaseA"],
    sold_quantity: 15,
    description: "El Samsung Galaxy S22 combina potencia y elegancia. Equipado con el procesador Exynos 2200, cámara triple de 50MP, y pantalla Dynamic AMOLED 2X de 6.1 pulgadas. Incluye carga inalámbrica y resistencia al agua IP68."
  },
  {
    author: {
      name: "Juan4",
      lastname: "Pérez"
    },
    id: "MLA3334443",
    title: "Samsung Galaxy S22",
    price: {
      currency: "ARS",
      amount: 750000,
      decimals: 0
    },
    picture: "/images/samsungS22.jpg",
    condition: "new",
    free_shipping: false,
    category: ["Tecnología", "Celulares", "Smartphones", "Samsung"],
    sold_quantity: 15,
    description: "El Samsung Galaxy S22 combina potencia y elegancia. Equipado con el procesador Exynos 2200, cámara triple de 50MP, y pantalla Dynamic AMOLED 2X de 6.1 pulgadas. Incluye carga inalámbrica y resistencia al agua IP68."
  },
  {
    author: {
      name: "Juan5",
      lastname: "Pérez"
    },
    id: "MLA3334444",
    title: "Samsung Galaxy S22",
    price: {
      currency: "ARS",
      amount: 750000,
      decimals: 0
    },
    picture: "/images/samsungS22.jpg",
    condition: "new",
    free_shipping: false,
    category: ["Tecnología", "Celulares", "Smartphones", "Samsung","ClaseB"],
    sold_quantity: 15,
    description: "El Samsung Galaxy S22 combina potencia y elegancia. Equipado con el procesador Exynos 2200, cámara triple de 50MP, y pantalla Dynamic AMOLED 2X de 6.1 pulgadas. Incluye carga inalámbrica y resistencia al agua IP68."
  },
  {
    author: {
      name: "Juan6",
      lastname: "Pérez"
    },
    id: "MLA555666",
    title: "Xiaomi Redmi Note 11",
    price: {
      currency: "ARS",
      amount: 450000,
      decimals: 0
    },
    picture: "/images/redmiNote11.jpg",
    condition: "new",
    free_shipping: true,
    category: ["Tecnología", "Celulares", "Smartphones", "Xiaomi"],
    sold_quantity: 8,
    description: "El Xiaomi Redmi Note 11 ofrece excelente relación calidad-precio. Con pantalla AMOLED de 6.43 pulgadas, cámara cuádruple de 50MP, y batería de 5000mAh con carga rápida de 33W."
  },
  {
    author: {
      name: "Juan7",
      lastname: "Pérez"
    },
    id: "MLA777888",
    title: "Motorola Edge 30",
    price: {
      currency: "ARS",
      amount: 600000,
      decimals: 0
    },
    picture: "/images/motorolaEdge30.jpg",
    condition: "new",
    free_shipping: false,
    category: ["Tecnología", "Celulares", "Smartphones", "Motorola"],
    sold_quantity: 12,
    description: "El Motorola Edge 30 destaca por su diseño elegante y rendimiento equilibrado. Incluye pantalla OLED de 6.5 pulgadas, cámara triple de 50MP, y procesador Snapdragon 778G."
  }
];

// mock para detalle de producto
export const productDetailMock: ProductDetailResponse = {
  author: {
    name: "Juan",
    lastname: "Pérez"
  },
  item: {
    id: "MLA111222",
    title: "iPhone 13 128GB",
    price: {
      currency: "ARS",
      amount: 800000,
      decimals: 0
    },
    picture: "https://www.megatone.net/images//Articulos/zoom2x/209/MKT1246ETC-1.jpg",
    condition: "new",
    free_shipping: true,
    sold_quantity: 23,
    description: "El nuevo iPhone 13 con increíble rendimiento y cámara. Incluye el chip A15 Bionic, sistema de cámara dual de 12MP, y hasta 19 horas de reproducción de video. Disponible en varios colores y capacidades de almacenamiento."
  }
};