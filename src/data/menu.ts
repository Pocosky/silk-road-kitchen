import type { MenuCategory, MenuItem } from '@/types/models';

export const MENU_CATEGORIES: Array<'All' | MenuCategory> = [
  'All',
  'Mains',
  'Grill',
  'Starters',
  'Soups',
  'Salads',
  'Drinks',
  'Desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'plov',
    name: 'Wedding Plov',
    category: 'Mains',
    priceUZS: 45000,
    prepTimeMins: 60,
    description:
      'Traditional Tashkent festive rice slow-cooked in a cast-iron qozon with tender lamb, yellow carrots, chickpeas, whole garlic, and cumin.',
    ingredients: ['Devzira rice', 'Lamb shoulder', 'Yellow carrot', 'Chickpeas', 'Whole garlic', 'Cumin'],
    image: require('../../assets/images/plov.png'),
    isSignature: true,
  },
  {
    id: 'lagman',
    name: 'Hand-pulled Lagman',
    category: 'Mains',
    priceUZS: 42000,
    prepTimeMins: 35,
    description:
      'Chewy hand-pulled wheat noodles served in a rich aromatic beef and vegetable broth with bell peppers, tomatoes, and fresh herbs.',
    ingredients: ['Wheat noodles', 'Beef', 'Bell pepper', 'Tomato', 'Garlic', 'Cilantro'],
    image: require('../../assets/images/lagman.png'),
    isSignature: true,
  },
  {
    id: 'shashlik',
    name: 'Lamb Shashlik',
    category: 'Grill',
    priceUZS: 55000,
    prepTimeMins: 30,
    description:
      'Charcoal-grilled marinated lamb skewers with alternating fat pieces, served hot with pickled onion rings and fresh herbs.',
    ingredients: ['Lamb', 'Tail fat', 'Onion', 'Coriander seed', 'Sumac', 'Black pepper'],
    image: require('../../assets/images/shashlik.png'),
    isSignature: true,
  },
  {
    id: 'samsa',
    name: 'Tandyr Samsa',
    category: 'Starters',
    priceUZS: 14000,
    prepTimeMins: 20,
    description:
      'Flaky golden pastry baked inside a clay tandyr oven, filled with hand-chopped beef, sweet onions, and black sesame on top.',
    ingredients: ['Flaky dough', 'Minced beef', 'Onion', 'Black sesame', 'Cumin'],
    image: require('../../assets/images/samsa.png'),
    isSignature: false,
  },
  {
    id: 'chuchvara',
    name: 'Chuchvara Soup',
    category: 'Soups',
    priceUZS: 36000,
    prepTimeMins: 25,
    description:
      'Small hand-folded lamb dumplings simmered in clear savory broth, finished with dill and a spoon of tangy suzma.',
    ingredients: ['Lamb dumplings', 'Clear broth', 'Dill', 'Suzma', 'Onion'],
    image: require('../../assets/images/chuchvara.png'),
    isSignature: false,
  },
  {
    id: 'achichuk',
    name: 'Achichuk Salad',
    category: 'Salads',
    priceUZS: 22000,
    prepTimeMins: 10,
    description:
      'Crisp classic pairing for plov: paper-thin ripe Tashkent tomatoes, sweet red onion, green chili, and fresh basil.',
    ingredients: ['Ripe tomato', 'Red onion', 'Sweet basil', 'Green chili', 'Sea salt'],
    image: require('../../assets/images/achichuk.png'),
    isSignature: false,
  },
  {
    id: 'eggplant_salad',
    name: 'Crispy Eggplant Salad',
    category: 'Salads',
    priceUZS: 28000,
    prepTimeMins: 15,
    description:
      'Lightly fried golden eggplant pieces tossed with sweet chili glaze, cherry tomatoes, cream cheese, herbs, and toasted sesame.',
    ingredients: ['Eggplant', 'Cherry tomato', 'Cream cheese', 'Sweet chili', 'Sesame'],
    image: require('../../assets/images/eggplant_salad.png'),
    isSignature: false,
  },
  {
    id: 'green_tea',
    name: 'Green Tea',
    category: 'Drinks',
    priceUZS: 12000,
    prepTimeMins: 5,
    description:
      'Traditional teapot of loose-leaf Uzbek green tea (kok choy) with fresh mint leaves, served with ceramic piyola cups.',
    ingredients: ['Green tea leaves', 'Fresh mint', 'Filtered water'],
    image: require('../../assets/images/green_tea.png'),
    isSignature: false,
  },
  {
    id: 'chak_chak',
    name: 'Honey Chak-Chak',
    category: 'Desserts',
    priceUZS: 20000,
    prepTimeMins: 5,
    description:
      'Crunchy golden dough ribbons glazed with warm mountain honey and topped with crushed pistachios and walnuts.',
    ingredients: ['Crispy dough', 'Natural honey', 'Pistachios', 'Walnuts'],
    image: require('../../assets/images/chak_chak.png'),
    isSignature: false,
  },
];

export function getDishById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}
