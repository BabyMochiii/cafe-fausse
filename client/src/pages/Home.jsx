import React from 'react';

export default function Home() {
  return (
    <section className="home-section">
      {/* Hero */}
      <div className="hero">
        <img
          src={process.env.PUBLIC_URL + "/assets/interior.jpg"}
          alt="Interior"
        />
        <div className="hero-text">
          <h1>Café Fausse</h1>
          <p>Fine dining blending traditional flavors with modern innovation.</p>
        </div>
      </div>

      {/* Contact Card */}
      <div className="contact-card">
        <h3>Contact</h3>
        <p>Address: 1234 Culinary Ave, Suite 100, Washington, DC 20002</p>
        <p>Phone: (202) 555-4567</p>
        <p>Hours: Mon–Sat 5:00PM–11:00PM; Sun 5:00PM–9:00PM</p>
      </div>
    </section>
  );
}
