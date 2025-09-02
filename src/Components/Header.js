import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import './Header.css';

const messages = [
  "New arrival every weekend",
  "Free shipping on all students",
  "Exclusive discounts for students"
];

export default function Header() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(false);

  const switchMessage = (direction) => {
    // Trigger fade-out
    setFade(true);

    // Wait for fade-out to finish, then switch message
    setTimeout(() => {
      setIndex((prev) => {
        if (direction === "next") {
          return prev === messages.length - 1 ? 0 : prev + 1;
        } else {
          return prev === 0 ? messages.length - 1 : prev - 1;
        }
      });
      setFade(false); 
    }, 400); 
  };

  return (
    <div className="header-container">
      <button onClick={() => switchMessage("prev")} className="arrow-button">
        <ChevronLeft />
      </button>

      <div className={`message ${fade ? 'fade-out' : ''}`}>
        {messages[index]}
      </div>

      <button onClick={() => switchMessage("next")} className="arrow-button">
        <ChevronRight />
      </button>
    </div>
  );
}
