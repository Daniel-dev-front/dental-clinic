import React, { useEffect } from "react";
import scss from "./WeStore.module.scss";
import { useProduct } from "../../context/MainContext";
import { useNavigate } from "react-router-dom";
const WeStore = () => {
  const navigate = useNavigate();
  const { product, readProduct } = useProduct();
  useEffect(() => {
    readProduct();
  }, []);
  return (
    <section className="container">
      <div className={scss.content}>
        <h2>Наш Магазин</h2>
        <div className={scss.store}>
          {product.map((item, idx) => (
            <div key={idx} className={scss.product}>
              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <button onClick={() => navigate("/store")}>В магазин</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeStore;
