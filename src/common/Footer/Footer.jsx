import React from "react";
import { Link } from "react-router-dom";
import { DEMO_MODE } from "../../config";

const REPO_URL = "https://github.com/NouraMohamed7/exclusive-store";

function Footer() {
  return (
    <footer className="bg-black text-white pt-5">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md">
            <h5 className="mb-3">Exclusive</h5>
            <p>
              Online store front end built by the Deep Dive 25 team with React
              and Vite.
            </p>
            <p className="mb-0">
              <a
                href={REPO_URL}
                className="text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source code on GitHub
              </a>
            </p>
          </div>

          <div className="col-md">
            <h5 className="mb-3">About this site</h5>
            {DEMO_MODE ? (
              <p className="mb-0">
                This is a demo. The team&apos;s API is offline, so the
                catalogue, prices and orders here are sample data and nothing
                can be bought. There is no support desk and no shop behind this
                page.
              </p>
            ) : (
              <p className="mb-0">
                Front-end demonstration of the team&apos;s store API.
              </p>
            )}
          </div>

          <div className="col-md">
            <h5 className="mb-3">Account</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/account" className="text-white">
                  My Account
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-white">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-white">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/carts" className="text-white">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="text-white">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-md">
            <h5 className="mb-3">Quick Link</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/products" className="text-white">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white">
                  About the project
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-white">
                  Admin panel
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        className="text-center py-2 mt-4"
        style={{ backgroundColor: "rgba(255,255,255,0.1)", minHeight: "34px" }}
      >
        <small>
          © 2026 Exclusive - Deep Dive 25 team project. Demo build, not a real
          shop.
        </small>
      </div>
    </footer>
  );
}

export default Footer;
