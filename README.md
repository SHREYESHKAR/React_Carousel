# EXPERIMENT 5: IMAGE CAROUSEL IN REACT
## NAME : SHREYESHKAR SEKAR
## REGISTRATION NUMBER : 212224220099
## DATE : 27-11-2026




## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.css
```


* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Poppins', sans-serif;
  background: #f3eaff;
}

.container {
  min-height: 100vh;
  padding: 60px 20px;
  text-align: center;
  background: linear-gradient(135deg, #e6d5ff, #ffdff1, #d9e8ff);
}

h1 {
  font-size: 42px;
  color: #57227a;
  margin-bottom: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.subtitle {
  color: #80549b;
  font-size: 18px;
  margin-bottom: 40px;
  font-style: italic;
}

.carousel {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
}

.carousel img {
  width: 700px;
  height: 420px;
  object-fit: cover;
  border-radius: 25px;
  border: 5px solid white;
  box-shadow: 0 15px 35px rgba(91, 42, 130, 0.25);
  transition: 0.4s ease;
}

.carousel img:hover {
  transform: scale(1.02);
}

button {
  width: 55px;
  height: 55px;
  border: none;
  border-radius: 15px;
  background: linear-gradient(135deg, #8e44ad, #d65db1);
  color: white;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 5px 15px rgba(142, 68, 173, 0.3);
  transition: 0.3s ease;
}

button:hover {
  background: linear-gradient(135deg, #d65db1, #8e44ad);
  transform: translateY(-4px);
}

.dots {
  margin-top: 30px;
}

.dots span {
  display: inline-block;
  margin: 8px;
  color: #b89acb;
  cursor: pointer;
  font-size: 17px;
  transition: 0.3s;
}

.dots span:hover {
  color: #8e44ad;
  transform: scale(1.3);
}

.dots .active {
  color: #8e44ad;
  font-size: 24px;
}

.counter {
  margin-top: 20px;
  color: #57227a;
  font-size: 16px;
  font-weight: bold;
}

@media (max-width: 768px) {
  .container {
    padding: 50px 15px;
  }

  h1 {
    font-size: 28px;
  }

  .carousel {
    gap: 10px;
  }

  .carousel img {
    width: 75%;
    height: 260px;
  }

  button {
    width: 40px;
    height: 40px;
    font-size: 18px;
    border-radius: 12px;
  }
}



```

App.jsx
```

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



```
## OUTPUT

![alt text](o1.png)

![alt text](o2.png)

![alt text](o3.png)

## RESULT
The program for creating Image Carousel using React is executed successfully.
