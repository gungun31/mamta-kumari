import React, { useState } from 'react'
import { useDispatch } from "react-redux";
import { addToCart } from "./redux/cartSlice";
import Popup from './Popup';

function Drinks() {
  const dispatch = useDispatch();
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  
  const drinksData = [
  {
    id: 1,
    name: "Coca Cola",
    category: "Soft Drink",
    price: 60,
    image: "coca.jpg"
  },
  {
    id: 2,
    name: "Orange Juice",
    category: "Juice",
    price: 80,
    image: "orengeJuice.jpg"
  },
  {
    id: 3,
    name: "Latte",
    category: "Coffee",
    price: 120,
    image: "latte.jpg"
  },
  {
    id: 4,
    name: "Green Tea",
    category: "Tea",
    price: 50,
    image: "greenTea.jpg"
  }
];
 
const handleAddToCart = (item) => {
  dispatch(addToCart(item));
  setPopupMessage(`${item.name} added to cart`);
  setShowPopup(true);
  setTimeout(() => setShowPopup(false), 2000);
};

  return (
    <>
  <div className="drinks-container">
  <h2 className="drinks-title">Drink Menu</h2>

  <div className="drinks-grid">
    {drinksData.map((drink) => (
      <div key={drink.id} className="drink-card">
        <img src={drink.image} alt={drink.name} className="drink-image" />
        <h3 className="drink-name">{drink.name}</h3>
        <p className="drink-info">Category: {drink.category}</p>
        <p className="drink-info">Price: ₹{drink.price}</p>

<button
          className="add-btn"
          onClick={() => handleAddToCart(drink)}
        >
          Add to Cart
        </button>
      </div>
    ))}
  </div>
  <Popup show={showPopup} message={popupMessage} />
</div>
    </>
  )
}
export default Drinks;
