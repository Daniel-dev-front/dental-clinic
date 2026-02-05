import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
const productContext = createContext();
export const useProduct = () => useContext(productContext);

const MainContext = ({ children }) => {
  const [product, setProduct] = useState([]);
  // const [service, setService] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const [counts, setCounts] = useState(() => {
    const saved = localStorage.getItem("orderCounts");
    return saved ? JSON.parse(saved) : {};
  });
  const filterProducts = product.filter((data) =>
    data.name?.toLowerCase().includes((search || "").toLowerCase()),
  );
  const increase = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1,
    }));
  };

  const decrease = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) > 1 ? prev[id] - 1 : +1,
    }));
  };
  useEffect(() => {
    localStorage.setItem("orderCounts", JSON.stringify(counts));
  }, [counts]);

  const API = "https://api-crud.elcho.dev/api/v1/f27f8-d3803-495c5/dentaStore"; // магазин товаров
  const WISHLIST =
    "https://api-crud.elcho.dev/api/v1/ef272-abc2a-6ce34/dentaWishlist"; // избранное услуг и товаров
  const CART = "https://api-crud.elcho.dev/api/v1/9e84a-1e80d-fc02f/dentaCart";
  const SERVICES =
    "https://api-crud.elcho.dev/api/v1/0fee7-150df-21ce2/dentaService"; // сами услуги

  async function addProduct(newProduct) {
    // добавление товара в магазин
    await axios.post(API, newProduct);
    readProduct();
  }
  async function readProduct() {
    // чтение этого товара
    const { data } = await axios.get(`${API}?per_page=100`);
    setProduct(data.data);
  }

  async function deleteProduct(id) {
    // удаление товара
    await axios.delete(`${API}/${id}`);
    readProduct();
  }
  const clearAll = async () => {
    // стереть корзину
    try {
      await axios.delete(CART);
      setCart([]);
      console.log("Корзина успешно очищена в БД");
    } catch (error) {
      console.error("Ошибка при очистке корзины:", error);
    }
  };

  async function addWishlist(newWishlist) {
    // добавление избранное
    await axios.post(WISHLIST, newWishlist);
    readWishlist();
  }
  async function readWishlist() {
    // публикация избранное
    const { data } = await axios.get(`${WISHLIST}?per_page=100`);
    setWishlist(data.data);
  }
  async function deleteWishlist(id) {
    // удаленние избронное
    await axios.delete(`${WISHLIST}/${id}`);
    readWishlist();
  }
  // async function addCart(newCart) {
  //   await axios.post(CART_API, newCart);
  //   readCart();
  // }
  async function addCart(newCart) {
    // добавление в корзину
    try {
      const response = await axios.get(CART);
      const cartArray = response.data.data || [];
      const incomingId = newCart._id || newCart.id;
      const existingItem = cartArray.find(
        (item) => item.originalId === newCart._id,
      );

      if (existingItem) {
        await axios.patch(`${CART}/${existingItem._id}`, {
          quantity: Number(existingItem.quantity || 1) + 1,
        });
        console.log("Количество обновлено");
      } else {
        const itemToAdd = {
          ...newCart,
          originalId: incomingId,
          quantity: 1,
        };

        delete itemToAdd._id;
        delete itemToAdd.id;

        await axios.post(CART, itemToAdd);
        console.log("Товар добавлен");
      }

      readCart();
    } catch (error) {
      console.error(
        "Детальная ошибка API:",
        error.response?.data || error.message,
      );
    }
  }
  const updateQuantity = async (cartItem, delta) => {
    const newQty = (cartItem.quantity || 1) + delta;
    if (newQty < 1) return;

    try {
      await axios.patch(`${CART}/${cartItem._id}`, { quantity: newQty });
      readCart();
    } catch (error) {
      console.error("Ошибка обновления:", error);
    }
  };
  async function readCart() {
    // публикация корзины(данные)
    const { data } = await axios.get(`${CART}?per_page=100`);
    setCart(data.data);
  }
  async function deleteCart(id) {
    // удаленние корзины (1х)
    await axios.delete(`${CART}/${id}`);
    readCart();
  }
  const totalPrice = cart.reduce((sum, item) => {
    // общяя цена
    const itemTotal = item.price * item.quantity;
    return sum + itemTotal;
  }, 0);

  const values = {
    filterProducts,
    addProduct,
    readProduct,
    deleteProduct,
    product,
    addCart,
    readCart,
    deleteCart,
    updateQuantity,
    clearAll,
    cart,
    addWishlist,
    readWishlist,
    deleteWishlist,
    wishlist,
    totalPrice,
    increase,
    decrease,
    counts,
    search,
    setSearch,
  };
  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default MainContext;
