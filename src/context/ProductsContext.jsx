/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL, DEMO_MODE } from "../config";
import {
  demoProducts,
  demoCategories,
  getDemoProductsByCategory,
} from "../data/demoData";

export const ProductsContext = createContext();

const productsURL = `${API_BASE_URL}/products`;
const categoriesURL = `${API_BASE_URL}/categories`;

export const ProductsContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [productsOfCategory, setProductsOfCategory] = useState([]);
  const [categoryName, setCategoryName] = useState([]);
  const [sort, setSort] = useState("Default");
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProductsData(productsOfCategory);
  }, [productsOfCategory]);

  const getAllProducts = async () => {
    setLoading(true);
    try {
      if (DEMO_MODE) {
        setProducts(demoProducts);
        setProductsData(demoProducts);
        return;
      }

      const { data: allProductsRes } = await axios.get(productsURL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const allProducts = allProductsRes.data || [];

      const categoriesResponse = await axios.get(categoriesURL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const categories = categoriesResponse.data.data || [];

      const categoryProducts = [];
      for (const category of categories) {
        try {
          const categoryRes = await axios.get(
            `${productsURL}/category/${category._id}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          if (Array.isArray(categoryRes.data.data)) {
            categoryProducts.push(...categoryRes.data.data);
          }
        } catch (err) {
          console.error(`Error fetching products for category: ${category.name}`, err);
        }
      }

      const uniqueProducts = Array.from(
        new Map(
          [...allProducts, ...categoryProducts].map((p) => [p._id, p])
        ).values()
      );

      setProducts(uniqueProducts);
      setProductsData(uniqueProducts);
    } catch (error) {
      console.error("Error fetching product list:", error);
      setProducts([]);
      setProductsData([]);
    } finally {
      setLoading(false);
    }
  };

  const getCategoriesName = async () => {
    if (DEMO_MODE) {
      setCategoryName(demoCategories);
      return;
    }
    try {
      const { data } = await axios.get(categoriesURL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategoryName(data.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategoryName([]);
    }
  };

  const getProductsOfCategory = async (categoryId) => {
    if (DEMO_MODE) {
      setProductsOfCategory(getDemoProductsByCategory(categoryId));
      return;
    }
    try {
      const { data } = await axios.get(`${productsURL}/category/${categoryId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProductsOfCategory(data.data || []);
    } catch (error) {
      console.error("Error fetching category products:", error);
      setProductsOfCategory([]);
    }
  };

  const handelSortingData = (e) => {
    const value = e.target.value;
    const sortedProducts = [...products];

    switch (value) {
      case "Name(A-Z)":
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "Name(Z-A)":
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "Price(high:low)":
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case "Price(low:high)":
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      default:
        getAllProducts();
        setSort("Default");
        return;
    }

    setSort(value);
    setProducts(sortedProducts);
  };

  useEffect(() => {
    getAllProducts();
    getCategoriesName();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        products,
        loading,
        handelSortingData,
        sort,
        getCategoriesName,
        productsOfCategory,
        categoryName,
        getProductsOfCategory,
        token,
        setToken,
        productsData,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};
