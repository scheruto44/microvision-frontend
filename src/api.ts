// api.ts - Handles all communication with the FastAPI backend
const API_BASE_URL = 'http://localhost:8000/api';

export async function fetchCategories() {
  const response = await fetch(`${API_BASE_URL}/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
}

export async function fetchBrands() {
  const response = await fetch(`${API_BASE_URL}/brands`);
  if (!response.ok) throw new Error('Failed to fetch brands');
  return response.json();
}

export async function fetchProducts() {
  const response = await fetch(`${API_BASE_URL}/products`);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
}

export async function fetchProduct(idOrSlug: string) {
  const response = await fetch(`${API_BASE_URL}/products/${idOrSlug}`);
  if (!response.ok) throw new Error('Failed to fetch product');
  return response.json();
}

export async function fetchSolutions() {
  const response = await fetch(`${API_BASE_URL}/solutions`);
  if (!response.ok) throw new Error('Failed to fetch solutions');
  return response.json();
}

export async function fetchIndustries() {
  const response = await fetch(`${API_BASE_URL}/industries`);
  if (!response.ok) throw new Error('Failed to fetch industries');
  return response.json();
}



export async function fetchResources() {
  const response = await fetch(`${API_BASE_URL}/resources`);
  if (!response.ok) throw new Error('Failed to fetch resources');
  return response.json();
}

export async function submitQuoteRequest(data: any) {
  const response = await fetch(`${API_BASE_URL}/quote-requests`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to submit quote request');
  return response.json();
}

// Admin API
export async function createProduct(data: any) {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create product');
  return response.json();
}

export async function uploadFile(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) throw new Error('Failed to upload file');
  return response.json();
}

export async function updateProduct(id: string, data: any) {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update product');
  return response.json();
}

export async function deleteProduct(id: string) {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete product');
  return response.json();
}

export async function createCategory(data: any) {
  const response = await fetch(`${API_BASE_URL}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create category');
  return response.json();
}

export async function updateCategory(id: string, data: any) {
  const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update category');
  return response.json();
}

export async function deleteCategory(id: string) {
  const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete category');
  return response.json();
}

export async function createBrand(data: any) {
  const response = await fetch(`${API_BASE_URL}/brands`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create brand');
  return response.json();
}

export async function updateBrand(id: string, data: any) {
  const response = await fetch(`${API_BASE_URL}/brands/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update brand');
  return response.json();
}

export async function deleteBrand(id: string) {
  const response = await fetch(`${API_BASE_URL}/brands/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete brand');
  return response.json();
}

export async function fetchUsers() {
  const response = await fetch(`${API_BASE_URL}/users`);
  if (!response.ok) throw new Error('Failed to fetch users');
  return response.json();
}

export async function createUser(data: any) {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create user');
  return response.json();
}

export async function updateUser(id: string, data: any) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update user');
  return response.json();
}

export async function deleteUser(id: string) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete user');
  return response.json();
}

export async function fetchQuoteRequests() {
  const response = await fetch(`${API_BASE_URL}/quote-requests`);
  if (!response.ok) throw new Error('Failed to fetch quote requests');
  return response.json();
}

export async function updateQuoteRequest(id: string, data: any) {
  const response = await fetch(`${API_BASE_URL}/quote-requests/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update quote request');
  return response.json();
}

export async function fetchSettings() {
  const response = await fetch(`${API_BASE_URL}/settings`);
  if (!response.ok) throw new Error('Failed to fetch settings');
  return response.json();
}

export async function updateSetting(key: string, value: string) {
  const response = await fetch(`${API_BASE_URL}/settings/${key}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ value }),
  });
  if (!response.ok) throw new Error('Failed to update setting');
  return response.json();
}
