import React, { useEffect, useState } from "react";
import { useProduct } from "../../../context/MainContext";
import scss from "./AddProducts.module.scss";
const AddProducts = () => {
  const { addProduct, product, readProduct } = useProduct();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [img, setImg] = useState("");
  const [quantity, setQuantity] = useState(0);
  const handleClick = () => {
    const newProduct = {
      name: name,
      price: price,
      description: description,
      img: img,
      quantity: quantity,
      id: Date.now(),
      data: new Date(),
    };
    addProduct(newProduct);
    setName("");
  };
  useEffect(() => {
    readProduct();
  }, []);
  return (
    <section className="container">
      <div className={scss.add_content}>
        <div className={scss.left}>
          <input
            type="text"
            placeholder="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="new">
          {product.map((item, idx) => (
            <div key={idx}>
              <h1>{item.name}</h1>
            </div>
          ))}
        </div>
        <button onClick={handleClick}>add</button>
      </div>
    </section>
  );
};

export default AddProducts;
