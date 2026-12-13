import React from "react";
import "./about.css";
import { Link } from "react-router-dom";
import { TbTruckDelivery } from "react-icons/tb";
import { RiCustomerServiceLine } from "react-icons/ri";
import { IoShieldCheckmark } from "react-icons/io5";
import { DEMO_MODE } from "../../config";

import girlImage from "./../../assets/images/about_girl.jpg";
import boyImage from "./../../assets/images/about_boy.jpg";
import aboutimg from "./../../assets/images/Shopping bag concept illustration _ Free Vector.jpg";

const team = [
  { name: "Zena Ahmed", track: "Frontend", img: girlImage },
  { name: "Noura Mohamed", track: "Frontend", img: girlImage },
  { name: "Nehal Reda", track: "Frontend", img: girlImage },
  { name: "Menna Elgharabawi", track: "Backend", img: girlImage },
  { name: "Alaa", track: "Backend", img: girlImage },
  { name: "Khaled Mahmoud", track: "Backend", img: boyImage },
  { name: "Ahmed Ewaida", track: "Flutter", img: boyImage },
];

const About = () => {
  return (
    <div className="about">
      <div className="pageHeading  d-flex w-25 ">
        <Link to="/" className=" me-1">
          Home
        </Link>
        <span className="active ">about</span>
      </div>

      <section className="our-story">
        <div className="story-text">
          <h2>About this project</h2>
          <p>
            Exclusive is the online store our Deep Dive 25 team built as the
            team&apos;s final project: a customer storefront (home, categories,
            product pages, cart, wishlist, checkout) plus an admin dashboard
            for products, categories, users and messages.
          </p>
          <p>
            The front end is React 19 with Vite, React Router, Bootstrap and
            Axios. The team&apos;s API was written separately and it is offline
            now, which is why the site you are looking at runs on sample data
            instead.
          </p>
        </div>
        <div className="story-image">
          <img src={aboutimg} alt="Shopping bag illustration" />
        </div>
      </section>

      {DEMO_MODE && (
        <section className="demo-note container my-4">
          <h3>What &quot;demo&quot; means here</h3>
          <p>
            The API every page used to call returns an error today, so this
            build ships a sample catalogue and keeps your cart, wishlist and
            sign-in in your own browser. Product names, prices and images are
            placeholders, not a real shop. Adding to the cart and checking out
            works end to end, but no order is placed, no payment is taken and
            nothing leaves your browser. The admin panel opens with the demo
            admin account and is read-only.
          </p>
        </section>
      )}

      <h2>Meet Our Team </h2>
      <div className="team-container">
        {team.map((member) => (
          <div className="team-card" key={member.name}>
            <img src={member.img} alt="" />
            <h3>{member.name}</h3>
            <p>{member.track}</p>
          </div>
        ))}
      </div>

      <section className="features">
        <div className="feature-card">
          <div className="icon">
            <TbTruckDelivery />
          </div>
          <h3>DELIVERY SCREENS</h3>
          <p>Delivery and shipping screens are part of the storefront flow</p>
        </div>

        <div className="feature-card">
          <div className="icon">
            <RiCustomerServiceLine />
          </div>
          <h3>CONTACT FORM</h3>
          <p>The contact page posts to the team&apos;s API when it is running</p>
        </div>

        <div className="feature-card">
          <div className="icon">
            <IoShieldCheckmark />
          </div>
          <h3>ADMIN ROLES</h3>
          <p>The admin dashboard is limited to accounts with the admin role</p>
        </div>
      </section>
    </div>
  );
};

export default About;
