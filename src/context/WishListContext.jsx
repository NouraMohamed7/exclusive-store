/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { API_BASE_URL, DEMO_MODE } from "../config";
import { demoProducts } from "../data/demoData";

export const wishListContext = createContext();

const BASE_URL = API_BASE_URL;
const DEMO_KEY = "demo-wishlist";

export const WishListContextProvider = ({ children }) => {
  const [wishlistId, setWishlistId] = useState(null);
  const [proFavourite, setProFavourite] = useState([]);

  // Demo mode: the wishlist lives in this browser only.
  const readDemoWishlist = () => {
    try {
      const ids = JSON.parse(localStorage.getItem(DEMO_KEY)) || [];
      setProFavourite(
        ids
          .map((id) => demoProducts.find((p) => p._id === id))
          .filter(Boolean)
      );
    } catch {
      setProFavourite([]);
    }
  };

  const writeDemoWishlist = (products) => {
    localStorage.setItem(DEMO_KEY, JSON.stringify(products.map((p) => p._id)));
    setProFavourite(products);
  };

  const fetchWishlist = async () => {
    if (DEMO_MODE) {
      readDemoWishlist();
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setWishlistId(null);
      setProFavourite([]);
      return;
    }

    try {
      const res = await axios.get(`${BASE_URL}/wishlist`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const wishlist = res?.data?.data;

      if (wishlist) {
        setWishlistId(wishlist._id || null);
        setProFavourite(wishlist.productId || []);
      } else {
        setWishlistId(null);
        setProFavourite([]);
      }
    } catch {
      setWishlistId(null);
      setProFavourite([]);
    }
  };

  const AddToWishlist = async (productId) => {
    if (DEMO_MODE) {
      const product = demoProducts.find((p) => p._id === productId);
      if (!product) return;
      if (proFavourite.some((p) => p._id === productId)) {
        toast.info("Already in your wishlist");
        return;
      }
      writeDemoWishlist([...proFavourite, product]);
      toast.success("Added to wishlist (saved in this browser only)");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You must be logged in to add to wishlist");
      return;
    }

    try {
      await axios.post(
        `${BASE_URL}/wishlist`,
        { productId: [productId] },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Product added to wishlist");
      await fetchWishlist();
    } catch (err) {
      console.error("AddToWishlist error:", err.response?.data || err.message);
      toast.error("Failed to add to wishlist");
    }
  };

  const RemoveFromWishlist = async (productId) => {
    if (DEMO_MODE) {
      writeDemoWishlist(proFavourite.filter((p) => p._id !== productId));
      toast.success("Removed from wishlist");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You must be logged in to remove from wishlist");
      return;
    }

    if (!wishlistId) {
      toast.error("Wishlist not found");
      return;
    }

    try {
      await axios.delete(`${BASE_URL}/wishlist/${wishlistId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProFavourite((prev) => prev.filter((product) => product._id !== productId));
      toast.success("Product removed");
    } catch (err) {
      if (err.response?.status === 404) {
        setWishlistId(null);
        setProFavourite([]);
        toast.info("Wishlist is now empty.");
      } else {
        toast.error("Failed to remove product from wishlist");
      }
    }
  };

  useEffect(() => {
    fetchWishlist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <wishListContext.Provider
      value={{ proFavourite, AddToWishlist, RemoveFromWishlist }}
    >
      {children}
    </wishListContext.Provider>
  );
};
