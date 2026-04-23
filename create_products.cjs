const fs = require('fs');

const baseProducts = [
  {
    "id": 1,
    "title": "X Lows CORTADO",
    "price": 4299,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_b2ceddb3-badb-425c-9234-ac37f2ebf907_1.jpg",
    "description": "The Cortado is a study in perfect ratios. pristine white canvas flows like steamed milk..."
  },
  {
    "id": 2,
    "title": "X Lows ARMSTRONG",
    "price": 4299,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_1_-min_4c8e1b24-6b88-4f1f-b789-15d327668763.jpg",
    "description": "There's something about defying gravity that changes you. Armstrong is for those who know that the moon was just the beginning."
  },
  {
    "id": 3,
    "title": "X Lows CHESTNUT",
    "price": 4299,
    "image": "https://www.wearcomet.com/cdn/shop/files/lateral_2_-min_38e5dc83-44f9-4d70-8d75-92283827ce0f.jpg",
    "description": "The Chestnut embodies classic autumn warmth with its rich brown accents and protective black shell."
  },
  {
    "id": 4,
    "title": "X Lows MIDNIGHT",
    "price": 4499,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_b2ceddb3-badb-425c-9234-ac37f2ebf907_1.jpg",
    "description": "Unleash your dark side. The Midnight edition offers an all-black sleek profile with hyper-durable materials."
  },
  {
    "id": 5,
    "title": "X Lows NEON BURST",
    "price": 4599,
    "image": "https://www.wearcomet.com/cdn/shop/files/lateral_2_-min_38e5dc83-44f9-4d70-8d75-92283827ce0f.jpg",
    "description": "For those who want to be seen. High-visibility neon highlights mixed with a sturdy grey frame."
  },
  {
    "id": 6,
    "title": "X Lows ARCTIC",
    "price": 4399,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_1_-min_4c8e1b24-6b88-4f1f-b789-15d327668763.jpg",
    "description": "Frosty blue hues and stark white laces. The Arctic edition brings a cool touch to your daily footprint."
  },
  {
    "id": 7,
    "title": "X Lows CHERRY RED",
    "price": 4799,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_b2ceddb3-badb-425c-9234-ac37f2ebf907_1.jpg",
    "description": "Classic Cherry Red. Make a bold statement with these intensely colored, fiercely styled low tops."
  },
  {
    "id": 8,
    "title": "X Lows DESERT SAND",
    "price": 4299,
    "image": "https://www.wearcomet.com/cdn/shop/files/lateral_2_-min_38e5dc83-44f9-4d70-8d75-92283827ce0f.jpg",
    "description": "Earthy tones that blend with the streets. Perfect for casual outfits and urban explorations."
  },
  {
    "id": 9,
    "title": "X Lows OCEANIC",
    "price": 4499,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_1_-min_4c8e1b24-6b88-4f1f-b789-15d327668763.jpg",
    "description": "Deep blue like the sea. The Oceanic pairs perfect with denim and brings an adventurous vibe."
  },
  {
    "id": 10,
    "title": "X Lows PURE WHITE",
    "price": 4199,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_b2ceddb3-badb-425c-9234-ac37f2ebf907_1.jpg",
    "description": "The essential blank canvas. Crisp, clean, and goes with literally everything in your closet."
  },
  {
    "id": 11,
    "title": "X Lows PHANTOM",
    "price": 4899,
    "image": "https://www.wearcomet.com/cdn/shop/files/lateral_2_-min_38e5dc83-44f9-4d70-8d75-92283827ce0f.jpg",
    "description": "Grey-on-grey tonal mastery. The Phantom is an understated yet premium experience."
  },
  {
    "id": 12,
    "title": "X Lows SUNSET",
    "price": 4699,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_1_-min_4c8e1b24-6b88-4f1f-b789-15d327668763.jpg",
    "description": "A gradient of orange, pink, and red hues. Capture the golden hour everywhere you walk."
  },
  {
    "id": 13,
    "title": "X Lows MATCHA",
    "price": 4299,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_b2ceddb3-badb-425c-9234-ac37f2ebf907_1.jpg",
    "description": "Soft green accents on off-white canvas. A calming aesthetic for those relaxed days."
  },
  {
    "id": 14,
    "title": "X Lows LAVENDER",
    "price": 4399,
    "image": "https://www.wearcomet.com/cdn/shop/files/lateral_2_-min_38e5dc83-44f9-4d70-8d75-92283827ce0f.jpg",
    "description": "Pastel purple vibes. Soft, sweet, and undeniably fresh."
  },
  {
    "id": 15,
    "title": "X Lows GALAXY",
    "price": 4999,
    "image": "https://www.wearcomet.com/cdn/shop/files/Lateral_1_-min_4c8e1b24-6b88-4f1f-b789-15d327668763.jpg",
    "description": "Iridescent streaks and deep space black. The Galaxy edition is truly out of this world."
  }
];

const moreProducts = baseProducts.map(p => ({
  ...p,
  id: p.id + 15,
  title: p.title + " 2.0",
  price: p.price + 500
}));

const allProducts = [...baseProducts, ...moreProducts];

fs.writeFileSync('C:\\Users\\Prime\\Desktop\\react project\\shoe-hub\\src\\data\\products.json', JSON.stringify(allProducts, null, 2));
console.log('Created 30 products');
