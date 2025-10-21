import React from 'react';
import { useCart } from '../context/CartContext';
import './DishCard.css';

const DishCard = ({ dish }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(dish);
    alert(`${dish.name} added to cart!`);
  };

  // Log the image for debugging
  console.log('Dish image URL:', dish.image);

  const imageSrc =
    dish.image && dish.image.startsWith('http')
      ? dish.image
      : `http://localhost:5001/${dish.image}`;

  return (
    <div className="dish-card">
      <div className="dish-image" style={{ width: '200px', height: '200px' }}>
        <img
          src={imageSrc}
          alt={dish.name}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/placeholder.png'; // fallback image
          }}
        />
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
