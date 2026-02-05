import React from "react";
import scss from "./Trust.module.scss";
import { useNavigate } from "react-router-dom";
const Trust = () => {
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className={scss.trust_we}>
        <div className={scss.left}>
          <h2>Стоматология, которой можно доверять.</h2>
          <h4>
            Наша стоматология «Dental Clinic» существует уже более 5 лет,
            предоставляя стоматологическую помощь взрослым и детям. Мы
            предлагаем профилактику, лечение и эстетическую стоматологию,
            помогая пациентам сохранить здоровье зубов максимально комфортно.
          </h4>
          <div className={scss.btn}>
            <button onClick={() => navigate("/about")}>О нас</button>
          </div>
        </div>
        <img
          src="https://static.tildacdn.com/tild3032-6633-4366-a532-643335356139/6fgnff.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default Trust;
