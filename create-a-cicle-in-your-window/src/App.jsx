import { useState } from 'react';
import "./App.css";

export default function App() {

  const [circles, setCircles] = useState([]);

  const handleClick = (e) => {
    const newCircle = {
      left: e.clientX,
      top: e.clientY,
    }

    setCircles(((prev) => [...prev, newCircle]));
  }

  return (
    <div className="container" onClick={handleClick}>
      <p>Click anywhere for showing a circle.</p>

      {
        circles.map((circle, index) => (

      <div className="circle" key={index} style={circle}>
      </div>
        ))
      }   
    </div>
  );
}
