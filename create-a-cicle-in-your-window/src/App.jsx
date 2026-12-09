import { useState } from 'react';
import './App.css';

export default function App() {
  const [circles, setCircles] = useState([]);

  function handleClick(e) {
    const circle = {
       left: e.clientX,
      top: e.clientY 
    };
    setCircles((prev) => [...prev, circle]);
  }

  return (
    <div className="screen" onClick={handleClick}>
      <p>Click anywhere to draw a circle.</p>

      {circles.map((circle, index) => (
        <div key={index} className="circle" style={circle} />
      ))}
    </div>
  );
}
