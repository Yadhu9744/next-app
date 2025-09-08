
export async function getProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=12');
  const data = await res.json();
  return data.products;
}

export async function getProductById(id: any) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  return res.json();
}


export async function getProductsByCategory(category: string) {
  const res = await fetch(`https://dummyjson.com/products/category/${category}`);
  const data = await res.json();
  return data.products;
}
