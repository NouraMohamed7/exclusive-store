import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import "./checkout.css";
import useCart from "../../hook/useCart";
import { DEMO_MODE } from "../../config";

const SHIPPING = 99;

export default function Checkout() {
  const { cart, subTotall, clearCart } = useCart();
  const navigate = useNavigate();
  const [payment, setPayment] = useState("cash");
  const [form, setForm] = useState({
    firstName: "",
    company: "",
    street: "",
    apartment: "",
    city: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const total = (subTotall || 0) + (cart?.length ? SHIPPING : 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const missing = ["firstName", "street", "city", "phone", "email"].filter(
      (key) => !form[key].trim()
    );
    if (missing.length) {
      toast.error("Please fill in the required fields.");
      return;
    }

    Swal.fire({
      title: "Demo checkout",
      html: `
        <p>This is a front-end demo, so <b>no order was placed</b> and no
        payment was taken.</p>
        <p style="font-size:14px;color:#555">Nothing you typed was sent
        anywhere: the form stays in your browser.</p>
      `,
      icon: "info",
      confirmButtonText: "Back to the shop",
      confirmButtonColor: "#db4444",
    }).then(() => {
      clearCart();
      navigate("/");
    });
  };

  if (!cart || cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add something to the cart before checking out.</p>
        <Link to="/products" className="btn-sale">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      {/* Billing Details */}
      <div className="billing">
        <h2>Billing Details</h2>
        <form onSubmit={handlePlaceOrder}>
          <label>
            First Name*
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Company Name
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
            />
          </label>
          <label>
            Street Address*
            <input
              type="text"
              name="street"
              value={form.street}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Apartment, floor, etc. (optional)
            <input
              type="text"
              name="apartment"
              value={form.apartment}
              onChange={handleChange}
            />
          </label>
          <label>
            Town/City*
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Phone Number*
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email Address*
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <div className="save-info">
            <input type="checkbox" id="save" />
            <label htmlFor="save">
              Save this information for faster check-out next time
            </label>
          </div>

          <button type="submit" className="place-order">
            Place Order
          </button>
        </form>
      </div>

      {/* Order Summary */}
      <div className="summary">
        <h2>Your Order</h2>

        {cart.map((item) => (
          <div className="product" key={item._id}>
            <img src={item.images?.[0]} alt={item.name} />
            <span>
              {item.name}
              {item.amount > 1 ? ` x${item.amount}` : ""}
            </span>
            <span>${(item.price * item.amount).toFixed(2)}</span>
          </div>
        ))}

        <div className="price-row">
          <span>Subtotal:</span>
          <span>${(subTotall || 0).toFixed(2)}</span>
        </div>
        <div className="price-row">
          <span>Shipping:</span>
          <span>${SHIPPING.toFixed(2)}</span>
        </div>
        <div className="price-row total">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>

        {/* Payment Options */}
        <div className="payment">
          <label className={payment === "bank" ? "active" : ""}>
            <input
              type="radio"
              name="payment"
              value="bank"
              checked={payment === "bank"}
              onChange={(e) => setPayment(e.target.value)}
            />
            Bank
            <span className="checkmark">✔</span>
          </label>

          <label className={payment === "cash" ? "active" : ""}>
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={payment === "cash"}
              onChange={(e) => setPayment(e.target.value)}
            />
            Cash on delivery
            <span className="checkmark">✔</span>
          </label>
        </div>

        {DEMO_MODE && (
          <p className="checkout-demo-note">
            Demo: totals are calculated from your browser cart. No payment is
            taken and no order leaves this page.
          </p>
        )}
      </div>
    </div>
  );
}
