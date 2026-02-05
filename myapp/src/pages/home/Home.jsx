import React from "react";
import Main from "../../components/main/Main";
import AllService from "../../components/allService/AllService";
import Trust from "../../components/trust/Trust";
import NavServices from "../../components/navService/NavServices";
import WeStore from "../../components/weStore/WeStore";

const Home = () => {
  return (
    <div id="contentMain">
      <Main />
      <Trust />
      <NavServices />
      <WeStore />
    </div>
  );
};

export default Home;
