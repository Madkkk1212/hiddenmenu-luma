export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Makanan' | 'Minuman' | 'Topping' | 'Tambahan';
  imageKeyword: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Makanan
  {
    id: 'm1',
    name: 'Ayam Bakar Madu Luma',
    description: 'Slow-roasted chicken glazed with organic mountain honey and secret spices.',
    price: 45000,
    category: 'Makanan',
    imageKeyword: 'roasted chicken honey',
  },
  {
    id: 'm2',
    name: 'Nasi Goreng Wagyu',
    description: 'Truffle-infused jasmine rice with premium marble meat and organic egg.',
    price: 85000,
    category: 'Makanan',
    imageKeyword: 'wagyu fried rice',
  },
  {
    id: 'm3',
    name: 'Bebek Goreng Crispy',
    description: 'Tender heritage duck fried to perfection with traditional sambal mbe.',
    price: 65000,
    category: 'Makanan',
    imageKeyword: 'crispy duck',
  },
  {
    id: 'm4',
    name: 'Iga Bakar Penyet',
    description: 'Black angus short ribs grilled with sweet soy and spicy shrimp paste.',
    price: 95000,
    category: 'Makanan',
    imageKeyword: 'grilled ribs',
  },
  
  // Minuman
  {
    id: 'd1',
    name: 'Es Teh Pandan Wangi',
    description: 'Artisan black tea infused with fresh pandan leaves and palm nectar.',
    price: 18000,
    category: 'Minuman',
    imageKeyword: 'pandan tea',
  },
  {
    id: 'd2',
    name: 'Jus Alpukat Kopi',
    description: 'Creamy avocado puree swirled with single-origin espresso and chocolate.',
    price: 32000,
    category: 'Minuman',
    imageKeyword: 'avocado coffee',
  },
  {
    id: 'd3',
    name: 'Lychee Spring Fizz',
    description: 'Sparkling mineral water with whole lychees, mint, and elderflower.',
    price: 28000,
    category: 'Minuman',
    imageKeyword: 'lychee mocktail',
  },
  
  // Topping
  {
    id: 't1',
    name: 'Sambal Korek Extra',
    description: 'Intense garlic chili oil prepared fresh daily.',
    price: 5000,
    category: 'Topping',
    imageKeyword: 'sambal',
  },
  {
    id: 't2',
    name: 'Telor Mata Sapi',
    description: 'Sunny side up organic egg with a runny golden yolk.',
    price: 7000,
    category: 'Topping',
    imageKeyword: 'fried egg',
  },
  
  // Tambahan
  {
    id: 'a1',
    name: 'Nasi Putih Premium',
    description: 'Steamed aromatic Pandan Wangi rice from Cianjur.',
    price: 8000,
    category: 'Tambahan',
    imageKeyword: 'steamed rice',
  },
  {
    id: 'a2',
    name: 'Kerupuk Kaleng Luxury',
    description: 'Triple-fried traditional crackers for maximum crunch.',
    price: 5000,
    category: 'Tambahan',
    imageKeyword: 'crackers',
  },
];
