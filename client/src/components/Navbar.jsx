import React from 'react';

export default function Navbar({ onNavigate }) {
  return (
    <nav className="nav">
      <div className="brand">Café Fausse</div>
      <div className="links">
        <button onClick={() => onNavigate('home')}>Home</button>
        <button onClick={() => onNavigate('menu')}>Menu</button>
        <button onClick={() => onNavigate('reservations')}>Reservations</button>
        <button onClick={() => onNavigate('about')}>About</button>
        <button onClick={() => onNavigate('gallery')}>Gallery</button>
        <button onClick={() => onNavigate('newsletter')}>Newsletter</button>
      </div>
    </nav>
  );
}