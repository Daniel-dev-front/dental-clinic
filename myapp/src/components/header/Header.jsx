import React from "react";
import scss from "./Header.module.scss";
import { NavLink } from "react-router-dom";
import Main from "../main/Main";
const Header = () => {
  return (
    <div id="header">
      <div className="container">
        <div className={scss.header}>
          <div className={scss.logo}>
            <span>D</span>
            <h2>DentalClinic</h2>
          </div>
          <div className={scss.navi}>
            <NavLink className={scss.nav} to="/">
              <h4>Главная</h4>
            </NavLink>
            <NavLink className={scss.nav} to="/about">
              <h4>О нас</h4>
            </NavLink>
            <NavLink className={scss.nav} to="/services">
              <h4>Услуги</h4>
            </NavLink>
            <NavLink className={scss.nav} to="/store">
              <h4>Магазин</h4>
            </NavLink>
          </div>
          <div className={scss.register}>
            <NavLink className={scss.nav} to="/register">
              <h4>Зарегестрироваться</h4>
            </NavLink>
            <p className={scss.nav}>/</p>
            <NavLink className={scss.nav} to="/login">
              <h4>Войти</h4>
            </NavLink>
            <NavLink className={scss.nav} to="/addProduct">
              <h4>add</h4>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
