import React, { useState } from "react";
import FlipClockCountdown from "@leenguyen/react-flip-clock-countdown";
import "@leenguyen/react-flip-clock-countdown/dist/index.css";
import "../styles/CountdownTimer.css";

const CountdownTimer = () => {
  const [completed, setCompleted] = useState(false);
  const targetTime = new Date("2026-03-04T00:00:00").getTime();
  const butterflyCount = 20;

  return (
    <div className="timer-container">
      
      {/* BUTTERFLIES */}
      {[...Array(butterflyCount)].map((_, index) => (
        <div
          key={index}
          className="butterfly"
          style={{
            animationDuration: `${10 + Math.random() * 12}s`,
            animationDelay: `${Math.random() * 5}s`,
            left: `${Math.random() * 100}vw`,
            transform: `scale(${Math.random() * 1.5 + 0.4})`,
          }}
        >
          <img src="/butterfly.gif" alt="butterfly" className="butterfly-img" />
        </div>
      ))}

      {/* TEXT & CLOCK */}
      <div className="center-area">
        <div className="top-text">
          <p className="top1">Advance</p>
          <p className="top2">Happy Birthday</p>
          <p className="top3">Babyyyyy</p>
        </div>

        <div className="clock-holder">
          {!completed ? (
            <FlipClockCountdown
              to={targetTime}
              className="flip-clock-custom"
              onComplete={() => setCompleted(true)}
              labels={["Days", "Hours", "Minutes", "Seconds"]}
              showLabels
              showSeparators
            />
          ) : (
            <h2 className="timer-finished">🎉 Countdown Completed!</h2>
          )}
        </div>
      </div>

      {/* SUNFLOWER */}
      <img src="/sunflower.png" alt="sunflower" className="sunflower" />
    </div>
  );
};

export default CountdownTimer;
