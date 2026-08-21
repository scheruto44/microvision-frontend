// api.ts - Handles all communication with the FastAPI backend

const API_BASE_URL = `${import.meta.env.VITE_API_URL}/api`;

// Helper function for API requests
async function apiRequest(
  endpoint: string,
  options?: RequestInit,
) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `API request failed (${response.status}): ${errorText || response.statusText}`,
    );
  }

  return response.json();
}

// ============================================================
// PUBLIC API
// ============================================================

export async function fetchCategories() {
  return apiRequest("/categories");
}

export async function fetchBrands() {
  return apiRequest("/brands");
}

export async function fetchProducts() {
  return apiRequest("/products");
}

export async function fetchProduct(idOrSlug: string) {
  return apiRequest(`/products/${idOrSlug}`);
}

export async function fetchSolutions() {
  return apiRequest("/solutions");
}

export async function fetchIndustries() {
  return apiRequest("/industries");
}

export async function fetchResources() {
  return apiRequest("/resources");
}

export async function submitQuoteRequest(data: any) {
  return apiRequest("/quote-requests", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// ============================================================
// ADMIN - PRODUCTS
// ============================================================

export async function createProduct(data: any) {
  return apiRequest("/products", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function uploadFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `File upload failed (${response.status}): ${
        errorText || response.statusText
      }`,
    );
  }

  return response.json();
}

export async function updateProduct(id: string, data: any) {
  return apiRequest(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteProduct(id: string) {
  return apiRequest(`/products/${id}`, {
    method: "DELETE",
  });
}

// ============================================================
// ADMIN - CATEGORIES
// ============================================================

export async function createCategory(data: any) {
  return apiRequest("/categories", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateCategory(id: string, data: any) {
  return apiRequest(`/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteCategory(id: string) {
  return apiRequest(`/categories/${id}`, {
    method: "DELETE",
  });
}

// ============================================================
// ADMIN - BRANDS
// ============================================================

export async function createBrand(data: any) {
  return apiRequest("/brands", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateBrand(id: string, data: any) {
  return apiRequest(`/brands/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteBrand(id: string) {
  return apiRequest(`/brands/${id}`, {
    method: "DELETE",
  });
}

// ============================================================
// ADMIN - USERS
// ============================================================

export async function fetchUsers() {
  return apiRequest("/users");
}

export async function createUser(data: any) {
  return apiRequest("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateUser(id: string, data: any) {
  return apiRequest(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteUser(id: string) {
  return apiRequest(`/users/${id}`, {
    method: "DELETE",
  });
}

// ============================================================
// ADMIN - QUOTE REQUESTS
// ============================================================

export async function fetchQuoteRequests() {
  return apiRequest("/quote-requests");
}

export async function updateQuoteRequest(id: string, data: any) {
  return apiRequest(`/quote-requests/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// ============================================================
// ADMIN - SETTINGS
// ============================================================

export async function fetchSettings() {
  return apiRequest("/settings");
}

export async function updateSetting(key: string, value: string) {
  return apiRequest(`/settings/${key}`, {
    method: "PUT",
    body: JSON.stringify({ value }),
  });
}