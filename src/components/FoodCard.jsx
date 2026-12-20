import React from 'react';

const FoodCard = ({ item, onOpenAR }) => (
  <article className="food-card">
    <div className="img-container">
      <img src={item.image} alt={item.name} loading="lazy" />
      <span className="dish-label">Ashirwad favourite</span>
    </div>
    <div className="food-info">
      <div className="food-title-row">
        <h3>{item.name}</h3>
        <span className="dish-spark" aria-hidden="true">✳</span>
      </div>
      <p>{item.description}</p>
      <div className="price-row">
        <span className="price-label">A little treat</span>
        <span className="price">{item.price}</span>
      </div>
      <button className="ar-btn" onClick={() => onOpenAR(item.modelUrl)}>
        <span className="ar-btn-icon" aria-hidden="true">↗</span>
        View in AR
      </button>
    </div>
  </article>
);

export default FoodCard;
