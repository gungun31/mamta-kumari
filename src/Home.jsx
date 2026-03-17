import React from 'react';
import { useNavigate } from "react-router-dom";


export default function Home() {

   const navigate = useNavigate();

  const goToVeg = () => {
    navigate("/veg");
  };


  return (
    <>
       <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Foodie 🍴</h1>
        <p>Delicious Veg & Non-Veg dishes delivered to your door</p>
        <button className="order-btn"  onClick={goToVeg}>Order Now</button>
      </section>


      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>🌿 Fresh Ingredients</h3>
          <p>We use only fresh and organic ingredients.</p>
        </div>

        <div className="feature-card">
          <h3>🚀 Fast Delivery</h3>
          <p>Get your food delivered in under 30 minutes.</p>
        </div>

        <div className="feature-card">
          <h3>💳 Easy Payment</h3>
          <p>Multiple secure payment options available.</p>
        </div>
      </section>
    </div>
    </>
  )
}
