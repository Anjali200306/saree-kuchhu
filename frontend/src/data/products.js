// ----- Folder and product mapping -----
export const categoryFolders = {
  Bridal: 'bridal_bridal',
  'Party Wear': 'party_party',
  'Daily Wear': 'daily_daily',
  'Custom Designs': 'custom_custom',
};

export const productPrefixes = {
  Bridal: 'BRD',
  'Party Wear': 'PRT',
  'Daily Wear': 'DLY',
  'Custom Designs': 'CSM',
};

// Define ranges (we keep only the ones we want)
export const productRanges = {
  Bridal: { start: 1, end: 16 },
  'Party Wear': { start: 1, end: 14 },
  'Daily Wear': { start: 1, end: 14 },
  'Custom Designs': { start: 1, end: 10 },
};

const pad = (num, size = 3) => String(num).padStart(size, '0');

export const generateAllProducts = () => {
  const all = [];
  Object.entries(productPrefixes).forEach(([category, prefix]) => {
    const range = productRanges[category];
    const folder = categoryFolders[category];
    for (let i = range.start; i <= range.end; i++) {
      const id = `${prefix}${pad(i)}`;
      const images = [
        `/images/${folder}/${id}.jpeg`,
        `/images/${folder}/${id}zoom1.jpeg`,
        `/images/${folder}/${id}zoom2.jpeg`,
      ];
      all.push({
        id,
        category,
        title: `${category} Design ${id}`,
        images,
      });
    }
  });
  return all;
};

export const getAllProducts = generateAllProducts();

// Helper to get products by category
export const getProductsByCategory = (category) =>
  getAllProducts.filter(p => p.category === category);

// Helper to get a random product from a category
export const getRandomProduct = (category) => {
  const products = getProductsByCategory(category);
  return products.length ? products[Math.floor(Math.random() * products.length)] : null;
};