import React, { useState, useEffect } from 'react';
import DishCard from '../components/DishCard';
import menuService from '../services/menuService';
import './Menu.css';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const categories = ['All', 'Italian', 'Indian', 'American'];

  useEffect(() => {
    fetchDishes();
  }, []);

  const fetchDishes = async () => {
    try {
      setLoading(true);
      const data = await menuService.getAllDishes();
      setDishes(data);
      setError('');
    } catch (err) {
      setError('Failed to load menu. Please try again later.');
      console.error('Error fetching dishes:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredDishes = selectedCategory === 'All' 
    ? dishes 
    : dishes.filter(dish => dish.category === selectedCategory);

  if (loading) {
    return (
      <div className="menu-page">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '100px 20px' }}>
            <h2>Loading menu...</h2>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="menu-page">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '100px 20px' }}>
            <h2 style={{ color: '#e23744' }}>{error}</h2>
            <button onClick={fetchDishes} className="btn btn-primary" style={{ marginTop: '20px' }}>
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Our Menu</h1>
        <p>Explore our delicious selection of dishes</p>
      </div>

      <div className="container">
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredDishes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h3>No dishes found in this category</h3>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredDishes.map(dish => (
              <DishCard key={dish._id} dish={{ ...dish, id: dish._id }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;


