import React from 'react';
import { Link } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import './Home.css';

const Home = () => {
  const restaurants = [
    { id: 1, name: 'Italian Paradise', cuisine: 'Italian', rating: 4.5, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500' },
    { id: 2, name: 'Spice of India', cuisine: 'Indian', rating: 4.7, image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500' },
    { id: 3, name: 'American Diner', cuisine: 'American', rating: 4.3, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500' },
    { id: 4, name: 'Pasta House', cuisine: 'Italian', rating: 4.6, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500' },
    { id: 5, name: 'Curry Palace', cuisine: 'Indian', rating: 4.8, image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500' },
    { id: 6, name: 'Burger Joint', cuisine: 'American', rating: 4.4, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500' },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Discover the Best Food & Drinks</h1>
          <p>Order from your favorite restaurants and get it delivered to your doorstep</p>
          <Link to="/menu" className="btn btn-primary hero-btn">
            Explore Menu
          </Link>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">Popular Restaurants</h2>
        <div className="restaurants-grid">
          {restaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} {...restaurant} />
          ))}
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Fast Delivery</h3>
              <p>Get your food delivered in 30 minutes or less</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🍽️</div>
              <h3>Quality Food</h3>
              <p>Fresh ingredients and authentic recipes</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Affordable prices with great deals</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;