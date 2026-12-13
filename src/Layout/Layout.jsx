import React from 'react'
import './layout.css'
import { Outlet } from "react-router-dom";
import Header from './../common/Header/Header'
import Footer from './../common/Footer/Footer'
import Arrow from '../common/arrow/Arrow';
import DemoBanner from '../component/demoBanner/DemoBanner';

const Layout = () => {
  return (
    <div className="Layout">
      <DemoBanner />
      <Header />

      <Outlet />
      <Footer/>
      <Arrow/>

    </div>
  );
}

export default Layout
