import React from 'react';
import './RestaurantCard.css';

const RestaurantCard = ({ name, image, cuisine, rating }) => {
  return (
    <div className="restaurant-card">
      <div className="restaurant-image">
        <img src={image} alt={name} />
        <div className="restaurant-rating">⭐ {rating}</div>
      </div>
      <div className="restaurant-info">
        <h3>{name}</h3>
        <p className="cuisine">{cuisine}</p>
      </div>
    </div>
  );
};

export default RestaurantCard;