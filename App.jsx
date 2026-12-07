
import React, { useState } from "react";
import "./App.css";

function App() {
  const images = [
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200",
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200"
  ];

  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent((current + 1) % images.length);
  };

  const prevImage = () => {
    setCurrent((current - 1 + images.length) % images.length);
  };

  return (
    <div className="container">

      <h1>Image Carousel</h1>

      <div className="carousel">

        <button onClick={prevImage}>❮</button>

        <img
          src={images[current]}
          alt="Beautiful Scenery"
        />

        <button onClick={nextImage}>❯</button>

      </div>

      <div className="dots">
        {images.map((image, index) => (
          <span
            key={index}
            className={current === index ? "active" : ""}
            onClick={() => setCurrent(index)}
          >
            ●
          </span>
        ))}
      </div>

      <p className="counter">
        Image {current + 1} of {images.length}
      </p>

    </div>
  );
}

export default App;
