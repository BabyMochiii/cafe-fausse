import React from 'react';

export default function About() {
  return (
    <section>
      <h2>About Café Fausse</h2>
      <p>
        Founded in 2010 by Chef Antonio Rossi and restaurateur Maria Lopez, Café Fausse blends traditional Italian flavors with modern culinary innovation. Our mission is to provide an unforgettable dining experience that reflects both quality and creativity.
      </p>

      <h3>Founders</h3>
      <div className="founders-grid">
        <div className="founder-card">
          <img
            src={process.env.PUBLIC_URL + "/assets/antonio.jpg"}
            alt="Chef Antonio Rossi"
            className="founder-img"
          />
          <div className="founder-info">
            <strong>Chef Antonio Rossi</strong>
            <p>Head chef & culinary director.</p>
          </div>
        </div>

        <div className="founder-card">
          <img
            src={process.env.PUBLIC_URL + "/assets/maria.jpg"}
            alt="Maria Lopez"
            className="founder-img"
          />
          <div className="founder-info">
            <strong>Maria Lopez</strong>
            <p>Founder & operations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
