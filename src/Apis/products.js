import axios from "axios";
import { API_BASE_URL, DEMO_MODE } from "../config";
import { getDemoProductById } from "../data/demoData";

export const getProductById = async (token, productId) => {
    if (DEMO_MODE) {
        const product = getDemoProductById(productId);
        if (!product) throw { message: "Product not found" };
        return product;
    }

    try {
        const response = await axios.get(`${API_BASE_URL}/products/${productId}`, {
            headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data?.data) {
            return response.data.data;
        } else {
            throw new Error("Invalid response from server");
        }
    } catch (error) {
        console.error("Error fetching product details:", error.response?.data || error.message);
        throw error.response?.data || { message: "Failed to fetch product" };
    }
};
