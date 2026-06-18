const API_URL = "/products.json";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProducts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  await delay(2000);
  return data;
}

export async function getProductById(id) {
  const res = await fetch(API_URL);
  const data = await res.json();
  await delay(2000);
  return data.find((item) => item.id === Number(id));
}
