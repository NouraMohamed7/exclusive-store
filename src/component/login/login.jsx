import React, { useContext, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { loginUser } from "../../Apis/Login";
import "./login.css";
import { ProductsContext } from "../../context/ProductsContext";
import { ToastContainer, toast } from "react-toastify";
import loginimg from "./../../assets/images/loginimage.jpg";
import { DEMO_MODE, DEMO_ACCOUNTS } from "../../config";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setToken } = useContext(ProductsContext);

  const notice = location.state?.notice;
  const wanted = location.state?.from;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { token, role } = await loginUser({ email, password });

      setToken(token);
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      toast.success("Successfully logged in!", {
        position: "top-right",
        autoClose: 2000,
      });

      setTimeout(() => {
        if (wanted && role === "ADMIN") navigate(wanted);
        else if (role === "ADMIN") navigate("/admin");
        else navigate("/account");
      }, 1200);
    } catch (err) {
      console.error(err);
      setError(err.message || "Login failed");

      toast.error("Login failed! Please check your credentials.", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="pageHeading d-flex w-25 pt-5">
        <Link to="/" className=" me-1">
          Home
        </Link>
        <span className="active ">{location.pathname}</span>
      </div>
      <div className="login">
        <div className="login-img">
          <img src={loginimg} alt="loginimg" />
        </div>
        <div className="login-container">
          <p>Log in to Exclusive</p>
          <p>Enter your details below</p>

          {notice && (
            <p className="login-notice" role="status">
              {notice}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="login-actions">
              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? "Logging in..." : "Log In"}
              </button>
            </div>
            {error && <p className="error-message">{error}</p>}
          </form>

          {DEMO_MODE && (
            <div className="demo-accounts">
              <b>Demo accounts</b>
              <p>
                There is no server behind this demo, so these accounts exist
                only in your browser:
              </p>
              <ul>
                {DEMO_ACCOUNTS.map((a) => (
                  <li key={a.email}>
                    <code>{a.email}</code> / <code>{a.password}</code>
                    {a.role === "ADMIN" ? " (admin panel)" : " (shopper)"}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <ToastContainer />
      </div>
    </>
  );
};

export default Login;
