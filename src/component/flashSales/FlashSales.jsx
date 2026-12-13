import React, { useContext, useEffect, useState } from "react";
import "./flashSales.css";
import Product from "../../common/product/Product";
import { ProductsContext } from "../../context/ProductsContext";
import { useNavigate } from "react-router-dom";

const SALE_WINDOW_MS = 3 * 24 * 60 * 60 * 1000; // three days
const SALE_KEY = "flash-sale-deadline";

// A rolling three-day sale: whenever the window has run out (or on a first
// visit) the deadline moves to three days from now, so the countdown never
// sits at zero.
const getDeadline = () => {
  const now = Date.now();
  let stored = 0;
  try {
    stored = Number(localStorage.getItem(SALE_KEY));
  } catch {
    stored = 0;
  }

  if (!stored || Number.isNaN(stored) || stored <= now) {
    const next = now + SALE_WINDOW_MS;
    try {
      localStorage.setItem(SALE_KEY, String(next));
    } catch {
      /* storage can be blocked; the countdown still works for this visit */
    }
    return next;
  }

  return stored;
};

const splitTime = (ms) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
};

const pad = (n) => String(n).padStart(2, "0");

const FlashSales = () => {
  const navigate = useNavigate();
  const { products } = useContext(ProductsContext);
  const [left, setLeft] = useState(() => getDeadline() - Date.now());

  useEffect(() => {
    const tick = () => setLeft(getDeadline() - Date.now());
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const time = splitTime(left);
  const filteredProducts = products.filter((p) => p.price < 500).slice(0, 4);

  return (
    <div className="FlashSales mt-5">
      <section className="container mb-5">
        <div className="section-heading flash-head">
          <div>
            <p>Today’s</p>
          </div>
          <div>
            <h2>Flash Sales</h2>
            <div className="countdown flex align-center gap-2">
              <div className="time">
                <span>Days</span>
                <b>{pad(time.days)}</b>
              </div>
              <span>:</span>
              <div className="time">
                <span>Hours</span>
                <b>{pad(time.hours)}</b>
              </div>
              <span>:</span>
              <div className="time">
                <span>Minutes</span>
                <b>{pad(time.minutes)}</b>
              </div>
              <span>:</span>
              <div className="time">
                <span>Seconds</span>
                <b>{pad(time.seconds)}</b>
              </div>
            </div>
          </div>
        </div>

        <div className="product-sales w-100">
          {filteredProducts.map((ele) => (
            <div key={ele._id} className="cont-sale">
              <Product ele={ele} />
              <span className="sale">{ele.discountPercentage}%</span>
            </div>
          ))}
        </div>

        <button className="btn-sale" onClick={() => navigate("/products")}>
          View All Products
        </button>
      </section>
    </div>
  );
};

export default FlashSales;
