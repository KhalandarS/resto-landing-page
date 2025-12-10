import { MenuItem } from './types';

export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: '123'
};

export const INITIAL_MENU: MenuItem[] = [
  // --- SOUPS ---
  {
    id: '1',
    name: 'Leg Soup',
    description: 'Traditional healthy soup made with mutton trotters and mild spices.',
    price: 120,
    imageUrl: 'https://images.unsplash.com/photo-1547592180876-f2b5b50d8296?auto=format&fit=crop&w=800&q=80',
    category: 'Soup'
  },
  {
    id: '2',
    name: 'Plain Soup',
    description: 'Warm and comforting clear soup with light seasoning.',
    price: 30,
    imageUrl: 'https://images.unsplash.com/photo-1626809832731-3dc1286c7576?auto=format&fit=crop&w=800&q=80',
    category: 'Soup'
  },

  // --- SNACKS ---
  {
    id: '3',
    name: 'Dosa 1pc',
    description: 'Crispy golden crepe made from fermented rice and lentil batter.',
    price: 20,
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    category: 'Snack'
  },

  // --- CHICKEN STARTERS ---
  {
    id: '4',
    name: 'Chicken Fry',
    description: 'Crispy fried chicken pieces marinated in traditional spices.',
    price: 180,
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '5',
    name: 'Chicken Pepper',
    description: 'Spicy chicken stir-fry with a strong punch of black pepper.',
    price: 180,
    imageUrl: 'https://images.unsplash.com/photo-1606728035253-49e8a23146de?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '6',
    name: 'Chicken Masala',
    description: 'Succulent chicken coated in a rich and flavorful masala.',
    price: 180,
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '7',
    name: 'Chilli Chicken',
    description: 'Indo-Chinese style chicken tossed with green chilies and soy sauce.',
    price: 150,
    imageUrl: 'https://images.unsplash.com/photo-1525164286253-04e68b9d94c6?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '8',
    name: 'Lemon Chicken',
    description: 'Tangy and zesty chicken cooked with fresh lemon juice and herbs.',
    price: 200,
    imageUrl: 'https://images.unsplash.com/photo-1631515243349-e0603e488071?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '9',
    name: 'Chicken Ghee Roast',
    description: 'Mangalorean delicacy: Chicken roasted in pure ghee and red chilies (Standard).',
    price: 210,
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '10',
    name: 'Chicken Ghee Roast',
    description: 'Mangalorean delicacy: Chicken roasted in pure ghee and red chilies (Large).',
    price: 280,
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '11',
    name: 'Chicken Chaps',
    description: 'Tender chicken chops cooked in a thick, spicy gravy.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '12',
    name: 'Chicken Thava',
    description: 'Marinated chicken pieces seared to perfection on a flat tawa.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '13',
    name: 'Chicken Liver Thava Fry',
    description: 'Spicy chicken liver fry prepared on a hot tawa.',
    price: 180,
    imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d28538?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '14',
    name: 'Kasturi Chicken Dry',
    description: 'Dry chicken dish flavored with aromatic dried fenugreek leaves (Kasuri Methi).',
    price: 150,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '15',
    name: 'Kasturi Chicken Fry',
    description: 'Fried chicken tossed with the distinct flavor of Kasturi Methi.',
    price: 210,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '16',
    name: 'Kasturi Chicken Masala',
    description: 'Chicken cooked in a rich masala gravy infused with fenugreek.',
    price: 210,
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '17',
    name: 'Chicken Dry',
    description: 'Classic dry chicken preparation with roasted spices.',
    price: 210,
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80', // FIXED: AUTHENTIC FRIED CHICKEN
    category: 'Starter'
  },
  {
    id: '18',
    name: 'Pudina Chicken Dry',
    description: 'Refreshing dry chicken dish cooked with fresh mint leaves.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '19',
    name: 'Pudina Chicken Fry',
    description: 'Fried chicken with a zesty mint marinade.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '20',
    name: 'Pudina Chicken Masala',
    description: 'Chicken gravy with the cooling taste of pudina (mint).',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '21',
    name: 'Guntur Chicken Dry',
    description: 'Fiery Andhra-style dry chicken made with Guntur chillies.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '22',
    name: 'Guntur Chicken Fry',
    description: 'Spicy deep-fried chicken with the heat of Guntur spices.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '23',
    name: 'Guntur Chicken Masala',
    description: 'Hot and spicy chicken curry in Guntur style.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '24',
    name: 'Chicken 65',
    description: 'Famous deep-fried red chicken appetizer.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d28538?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '25',
    name: 'Chicken Liver Fry',
    description: 'Simple and tasty fried chicken liver with pepper.',
    price: 180,
    imageUrl: 'https://images.unsplash.com/photo-1543362906-ac1b452601e0?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '26',
    name: 'Chicken Liver Masala',
    description: 'Chicken liver cooked in a thick onion-tomato masala.',
    price: 180,
    imageUrl: 'https://images.unsplash.com/photo-1543362906-ac1b452601e0?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '27',
    name: 'Kakinad Chicken',
    description: 'Special chicken dish prepared in the coastal Kakinada style.',
    price: 200,
    imageUrl: 'https://images.unsplash.com/photo-1606728035253-49e8a23146de?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '28',
    name: 'Chicken Kabab 750 GM',
    description: 'Large portion of crispy fried chicken kababs.',
    price: 360,
    imageUrl: 'https://images.unsplash.com/photo-1606755456870-983141f22c4d?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '29',
    name: 'Chicken Kabab 1 KG',
    description: 'Family pack of crispy fried chicken kababs.',
    price: 480,
    imageUrl: 'https://images.unsplash.com/photo-1606755456870-983141f22c4d?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '30',
    name: 'Chicken Leg Pieces',
    description: 'Juicy chicken drumsticks fried or roasted.',
    price: 80,
    imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '31',
    name: 'Chicken Lolli',
    description: 'Frenched chicken winglets served with spicy sauce.',
    price: 180,
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '32',
    name: 'Fish Thava Fry',
    description: 'Fresh fish slice shallow fried on a tawa with spices.',
    price: 100,
    imageUrl: 'https://images.unsplash.com/photo-1516684732738-98e38435d033?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },

  // --- CHICKEN MAIN ---
  {
    id: '33',
    name: 'Naati Koli Curry',
    description: 'Traditional country chicken curry, rich in flavor.',
    price: 290,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    category: 'Main Course'
  },

  // --- MUTTON STARTERS ---
  {
    id: '34',
    name: 'Mutton Chops',
    description: 'Juicy mutton ribs cooked in spicy masala.',
    price: 320,
    imageUrl: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '35',
    name: 'Mutton Pepper',
    description: 'Tender mutton pieces stir-fried with black pepper.',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1606728035253-49e8a23146de?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '36',
    name: 'Mutton Fry',
    description: 'Mutton cubes fried with onion and spices.',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '37',
    name: 'Mutton Masala',
    description: 'Classic mutton gravy with aromatic Indian spices.',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '38',
    name: 'Mutton Ghee Roast',
    description: 'Mutton roasted in ghee with tangy and spicy masala.',
    price: 310,
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '39',
    name: 'Mutton Dry',
    description: 'Dry preparation of mutton with roasted spices.',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1567529684892-09290a1b2d05?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '40',
    name: 'Mutton 65',
    description: 'Deep-fried spicy boneless mutton bites.',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d28538?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '41',
    name: 'Mutton Kasturi Dry',
    description: 'Dry mutton dish flavored with Kasuri Methi.',
    price: 270,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '42',
    name: 'Mutton Kasturi Fry',
    description: 'Fried mutton tossed with dried fenugreek leaves.',
    price: 270,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '43',
    name: 'Boti Fry',
    description: 'Spicy fried mutton intestine (Boti), a local delicacy.',
    price: 180,
    imageUrl: 'https://images.unsplash.com/photo-1606728035253-49e8a23146de?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },
  {
    id: '44',
    name: 'Egg Boti',
    description: 'Mutton boti prepared with scrambled eggs and spices.',
    price: 200,
    imageUrl: 'https://images.unsplash.com/photo-1606728035253-49e8a23146de?auto=format&fit=crop&w=800&q=80',
    category: 'Starter'
  },

  // --- BIRYANIS ---
  {
    id: '45',
    name: 'Mutton Biryani',
    description: 'Aromatic biryani rice cooked with tender mutton pieces.',
    price: 190,
    imageUrl: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
    category: 'Biryani'
  },
  {
    id: '46',
    name: 'Chicken Biryani',
    description: 'Flavorful rice dish with chicken and spices.',
    price: 120,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    category: 'Biryani'
  },
  {
    id: '47',
    name: 'Chicken Kushka',
    description: 'Spiced biryani rice served without meat pieces (Chicken flavor).',
    price: 120,
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    category: 'Biryani'
  },
  {
    id: '48',
    name: 'Mutton Kushka',
    description: 'Spiced biryani rice served without meat pieces (Mutton flavor).',
    price: 60,
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    category: 'Biryani'
  },
  {
    id: '49',
    name: 'Mutton Naati Biryani',
    description: 'Our signature dish. Mutton cooked with jeera samba rice and Naati spices.',
    price: 350,
    imageUrl: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
    category: 'Biryani'
  },

  // --- BEVERAGES ---
  {
    id: '50',
    name: 'Masala Chaas',
    description: 'Spiced buttermilk with coriander, ginger, and green chilies.',
    price: 60,
    imageUrl: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80',
    category: 'Beverage'
  }
];