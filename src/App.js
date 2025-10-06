import React from "react";
import ScrollBoxes from "./components/ScrollBoxes";
import "./App.css";

function App() {
  return (
    <div className="App">
      <section className="hero-section">
        <div className="hero-content">
          <h1>READY GO-TO-MARKET PLAN</h1>
          <p>Transform your business from concept to market</p>
          <button className="cta-button">Start Your Journey</button>
        </div>
      </section>

      <ScrollBoxes />

      <section className="footer-section">
        <div className="footer-content">
          <p>© 2024 Your Business. All rights reserved.</p>
        </div>
      </section>
    </div>
  );
}

export default App;
