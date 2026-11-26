import { useEffect, useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Heading from "./components/Heading";
import { Outlet } from "react-router";
import useProducts from "./pages/ShopPage/products.jsx";
function App() {
  const url = "https://fakestoreapi.com/products";
  const [cart, setCart] = useState([]);
  const [shop, setShop] = useState([]);

  const { isLoading, error, data } = useProducts(url);
  console.log(isLoading);
  console.log(error);
  console.log(data);

  const cartSample = [
    {
      id: 1,
      title: "title",
      quantity: 1,
      price: 38,
    },
  ];

  const addToCart = (product) => {
    console.log(1);

    setCart((prev) => {
      const existing = prev[product.id];
      if (existing) {
        return {
          ...prev,
          [product.id]: { ...existing, quantity: existing.quantity + 1 },
        };
      }

      return {
        ...prev,
        [product.id]: {
          id: product.id,
          title: product.title,
          quantity: 1,
          price: product.price,
          oldPrice: product.oldPrice,
          image: product.image,
        },
      };
    });
  };

  const removeFromCart = (product) => {
    setCart((prev) => {
      const existing = prev[product.id];
      if (!existing) return prev;

      if (existing.quantity === 1) {
        return removeItem(prev, product);
      }

      return {
        ...prev,
        [product.id]: { ...existing, quantity: existing.quantity - 1 },
      };
    });
  };

  const removeItem = (prev, product) => {
    const newCart = { ...prev };
    delete newCart[product.id];
    return newCart;
  };
  return (
    <>
      <Heading cart={cart} />
      <Outlet
        context={{ data, cart, setCart, addToCart, removeFromCart, removeItem }}
      />
    </>
  );
}

export default App;
