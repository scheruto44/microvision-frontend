// api.ts - Centralized communication with the FastAPI backend

// ============================================================
// API CONFIGURATION
// ============================================================

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error(
    "VITE_API_URL is not configured. Add it to your Vercel environment variables.",
  );
}

// Remove trailing slash if one was accidentally added
const API_BASE_URL = `${API_URL.replace(/\/+$/, "")}/api`;

// ============================================================
// GENERIC API REQUEST
// ============================================================

async function apiRequest(
  endpoint: string,
  options: RequestInit = {},
) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    let errorMessage = response.statusText;

    try {
      const errorData = await response.json();

      if (typeof errorData?.detail === "string") {
        errorMessage = errorData.detail;
      } else if (typeof errorData?.message === "string") {
        errorMessage = errorData.message;
      } else {
        errorMessage = JSON.stringify(errorData);
      }
    } catch {
      try {
        errorMessage = await response.text();
      } catch {
        // Keep statusText
      }
    }

    throw new Error(
      `API request failed (${response.status}): ${errorMessage}`,
    );
  }

  // Handle empty responses
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// ============================================================
// ADMIN - AUTHENTICATION
// ============================================================

export async function loginAdmin(
  email: string,
  password: string,
) {
  return apiRequest("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });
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
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

// ============================================================
// ADMIN - PRODUCTS
// ============================================================

export async function createProduct(data: any) {
  return apiRequest("/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function uploadFile(file: File) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: formData,
  });

  if (!response.ok) {
    let errorMessage = response.statusText;

    try {
      const errorData = await response.json();

      if (typeof errorData?.detail === "string") {
        errorMessage = errorData.detail;
      } else {
        errorMessage = JSON.stringify(errorData);
      }
    } catch {
      try {
        errorMessage = await response.text();
      } catch {
        // Keep statusText
      }
    }

    throw new Error(
      `File upload failed (${response.status}): ${errorMessage}`,
    );
  }

  return response.json();
}

export async function updateProduct(
  id: string,
  data: any,
) {
  return apiRequest(`/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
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
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function updateCategory(
  id: string,
  data: any,
) {
  return apiRequest(`/categories/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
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
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function updateBrand(
  id: string,
  data: any,
) {
  return apiRequest(`/brands/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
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
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function updateUser(
  id: string,
  data: any,
) {
  return apiRequest(`/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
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

export async function updateQuoteRequest(
  id: string,
  data: any,
) {
  return apiRequest(`/quote-requests/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

// ============================================================
// ADMIN - SETTINGS
// ============================================================

export async function fetchSettings() {
  return apiRequest("/settings");
}

export async function updateSetting(
  key: string,
  value: string,
) {
  return apiRequest(`/settings/${key}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      value,
    }),
  });
}

export function getImageUrl(url: string | undefined | null): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    if (url.includes("localhost")) {
      const apiBase = API_URL.replace(/\/+$/, "");
      return url.replace(/^https?:\/\/[^/]+/, apiBase);
    }
    return url;
  }
  const apiBase = API_URL.replace(/\/+$/, "");
  if (url.startsWith("/")) {
    return `${apiBase}${url}`;
  }
  return `${apiBase}/${url}`;
}