import axios from "axios";
import { API_BASE_URL, DEMO_MODE } from "../config";
import {
  demoProducts,
  demoUsers,
  demoCategories,
  demoMessages,
} from "../data/demoData";

// Every call below has two paths: the real team API, and - while that API is
// down - the sample data that ships with the repo. Writes are refused in demo
// mode so nothing pretends to have been saved.

const demoReadOnly = () =>
  new Error("Demo mode: this panel is read-only, nothing is saved.");

// USERS

export const getAllUsers = async (token, page = 1) => {
    if (DEMO_MODE) return { data: demoUsers, currentPage: 1, totalPages: 1 };
    const response = await axios.get(`${API_BASE_URL}/users/allusers?page=${page}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export const getUserIds = async (token) => {
    if (DEMO_MODE) return { data: demoUsers.map((u) => ({ _id: u._id, name: u.name })) };
    const response = await axios.get(`${API_BASE_URL}/users/usersId`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export default async function ResendEmail(email) {
    if (DEMO_MODE) return null;
    try {
        const req = await fetch(`${API_BASE_URL}/users/resend`, {
            method: 'POST',
            body: JSON.stringify(email),
            headers: { "Content-Type": "application/json" }
        });
        if (!req.ok) {
            throw new Error(`Error: ${req.status}`);
        }
        return await req.json();
    } catch (error) {
        console.error("Request failed:", error.message);
        return null;
    }
}

export const changeUserRole = async (token, id, newRole) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.put(
        `${API_BASE_URL}/users/changerole`,
        { id, newRole },
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
};

export const deleteUser = async (token, id) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.delete(`${API_BASE_URL}/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

// PRODUCTS

export const getProducts = async (token, page = 1) => {
    if (DEMO_MODE) return { data: { data: demoProducts, pages: 1 } };
    return await axios.get(`${API_BASE_URL}/products?page=${page}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const addProduct = async (token, productData) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.post(`${API_BASE_URL}/products`, productData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export const updateProduct = async (token, productId, updatedData) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.put(`${API_BASE_URL}/products/${productId}`, updatedData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export const deleteProduct = async (token, productId) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.delete(`${API_BASE_URL}/products/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export const deleteProductImages = async (token, productId, images) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.delete(`${API_BASE_URL}/products/${productId}/images`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { images },
    });
    return response.data;
};

// CATEGORIES

export const getCategories = async (token) => {
    if (DEMO_MODE) return { data: demoCategories };
    const response = await axios.get(`${API_BASE_URL}/categories`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export const addCategory = async (token, categoryData) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.post(`${API_BASE_URL}/categories`, categoryData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export const updateCategory = async (token, categoryId, updatedData) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.put(`${API_BASE_URL}/categories/${categoryId}`, updatedData, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export const deleteCategory = async (token, categoryId) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.delete(`${API_BASE_URL}/categories/${categoryId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

// CONTACTS / MESSAGES

export const getContacts = async (token) => {
    if (DEMO_MODE) return { data: demoMessages };
    const response = await axios.get(`${API_BASE_URL}/contact`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};

export const deleteContact = async (token, contactId) => {
    if (DEMO_MODE) throw demoReadOnly();
    const response = await axios.delete(`${API_BASE_URL}/contact/${contactId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
};
