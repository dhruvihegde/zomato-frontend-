import React from 'react';
import { useCart } from '../context/CartContext';
import './DishCard.css';

const DishCard = ({ dish }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(dish);
    alert(`${dish.name} added to cart!`);
  };

  return (
    <div className="dish-card">
      <div className="dish-image">
        <img src={dish.image} alt={dish.name} />
        <span className="dish-category">{dish.category}</span>
      </div>
      <div className="dish-info">
        <h3>{dish.name}</h3>
        <p className="dish-description">{dish.description}</p>
        <div className="dish-footer">
          <span className="dish-price">${dish.price}</span>
          <button onClick={handleAddToCart} className="btn-add-cart">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;