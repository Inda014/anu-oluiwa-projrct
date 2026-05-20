import { PRODUCTS, Product } from "./products";

// Storage keys
const VIEWS_KEY = "babynest_recent_views";

/**
 * Track a product view in local storage
 */
export function trackProductView(productId: string) {
  try {
    const views = getRecentViews();
    const updated = [productId, ...views.filter(id => id !== productId)].slice(0, 5);
    localStorage.setItem(VIEWS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to track view", e);
  }
}

/**
 * Get recently viewed product IDs
 */
export function getRecentViews(): string[] {
  try {
    const saved = localStorage.getItem(VIEWS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

/**
 * Recommendation Engine Logic
 * Hybrid approach:
 * 1. content-based (based on category/tags of recently viewed)
 * 2. cross-category (if they saw maternity, show newborn care)
 */
export function getRecommendedProducts(limit: number = 4, customProducts: Product[] = PRODUCTS): Product[] {
  const recentIds = getRecentViews();
  if (recentIds.length === 0) {
    // If no history, show top rated/featured
    return [...customProducts].sort((a, b) => b.rating - a.rating).slice(0, limit);
  }

  const recentProducts = recentIds.map(id => customProducts.find(p => p.id === id)).filter(Boolean) as Product[];
  const categories = Array.from(new Set(recentProducts.map(p => p.category)));
  const tags = Array.from(new Set(recentProducts.flatMap(p => p.tags)));

  // Score products
  const scored = customProducts.map(product => {
    if (recentIds.includes(product.id)) return { product, score: -1 }; // Don't recommend what they just saw

    let score = 0;
    // Category match
    if (categories.includes(product.category)) score += 5;
    
    // Tag matches
    const tagMatches = product.tags.filter(t => tags.includes(t)).length;
    score += tagMatches * 2;

    // Cross-category boosts (e.g. Newborn -> Feeding)
    if (categories.includes("Pregnancy Care") && product.category === "Maternity") score += 3;
    if (categories.includes("Maternity") && product.category === "Baby Care") score += 3;
    if (categories.includes("Baby Care") && product.category === "Feeding") score += 3;

    return { product, score };
  });

  return scored
    .filter(s => s.score >= 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => s.product);
}

/**
 * Smart Category Suggester (using Gemini if available, or fallback)
 * This could be used for dynamic banners
 */
export async function getSmartCategorySuggestion(): Promise<string> {
  // Logic to suggest what they might need next
  // e.g. "You bought swaddles, maybe you need diapers or feeding sets?"
  return "Baby Care";
}
