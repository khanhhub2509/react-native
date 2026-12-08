import { getBooks } from '../product/productService';
import { getCategories } from '../category/categoryService';

export async function getStoreCatalog() {
  const [books, categories] = await Promise.all([getBooks(), getCategories()]);
  return { books: Array.isArray(books) ? books : [], categories: Array.isArray(categories) ? categories : [] };
}
