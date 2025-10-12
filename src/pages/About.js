import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Bistro cafe </h1>
        <p>Bringing delicious food to your doorstep</p>
      </div>

      <div className="container">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2025, Bistro cafe has been dedicated to connecting food lovers 
            with the best restaurants in town. We believe that great food should be 
            accessible to everyone, and we're committed to making that happen.
          </p>
          <p>
            Our platform brings together thousands of restaurants, offering diverse 
            cuisines from around the world. Whether you're craving Italian pasta, 
            Indian curry, or American burgers, we've got you covered.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Quality First</h3>
              <p>We partner only with restaurants that meet our high standards for food quality and hygiene.</p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>We ensure your food arrives hot and fresh, delivered by our reliable delivery partners.</p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">💝</div>
              <h3>Customer Satisfaction</h3>
              <p>Your happiness is our priority. We're always here to help with any concerns.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Why Choose Us?</h2>
          <ul className="benefits-list">
            <li>✓ Wide variety of cuisines and restaurants</li>
            <li>✓ Easy ordering process</li>
            <li>✓ Secure payment options</li>
            <li>✓ Real-time order tracking</li>
            <li>✓ Exclusive deals and discounts</li>
            <li>✓ 24/7 customer support</li>
          </ul>
        </section>

        <section className="about-section stats-section">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Restaurant Partners</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100K+</div>
              <div className="stat-label">Orders Delivered</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">20+</div>
              <div className="stat-label">Cities Covered</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
export default About;