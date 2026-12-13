import { Link } from "react-router-dom";
import "./demoBanner.css";
import { DEMO_MODE } from "../../config";

// Sits above the header on every page while the app runs on sample data, so no
// visitor can mistake the catalogue or an order for something real.
const DemoBanner = () => {
  if (!DEMO_MODE) return null;

  return (
    <div className="demo-banner" role="status">
      <span className="demo-badge">Demo</span>
      <span>
        Front-end portfolio project from the Deep Dive 25 team. The team's API
        is offline, so the products, prices and orders you see are sample data
        kept in your own browser. Nothing is for sale.{" "}
        <Link to="/about">Read more</Link>
      </span>
    </div>
  );
};

export default DemoBanner;
