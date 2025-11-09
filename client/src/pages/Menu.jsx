import React from 'react';

const menuData = {
  Starters: [
    { name: 'Bruschetta', desc: 'Fresh tomatoes, basil, olive oil, toasted baguette', price: '$8.50', image: '/bruschetta.jpg' },
    { name: 'Caesar Salad', desc: 'Crisp romaine with homemade Caesar dressing', price: '$9.00', image: '/salad.jpg' }
  ],
  'Main Courses': [
    { name: 'Grilled Salmon', desc: 'Lemon butter sauce and seasonal vegetables', price: '$22.00', image: '/salmon.jpg' },
    { name: 'Ribeye Steak', desc: '12 oz prime cut with garlic mashed potatoes', price: '$28.00', image: '/steak.jpg' },
    { name: 'Vegetable Risotto', desc: 'Creamy Arborio rice with wild mushrooms', price: '$18.00', image: '/risotto.jpg' }
  ],
  Desserts: [
    { name: 'Tiramisu', desc: 'Classic Italian dessert with mascarpone', price: '$7.50', image: '/tiramisu.jpg' },
    { name: 'Cheesecake', desc: 'Creamy cheesecake with berry compote', price: '$7.00', image: '/cheesecake.jpg' }
  ],
  Beverages: [
    { name: 'Red Wine (Glass)', desc: 'A selection of Italian reds', price: '$10.00', image: '/red-wine.jpg' },
    { name: 'White Wine (Glass)', desc: 'Crisp and refreshing', price: '$9.00', image: '/white-wine.jpg' },
    { name: 'Craft Beer', desc: 'Local artisan brews', price: '$6.00', image: '/beer.jpg' },
    { name: 'Espresso', desc: 'Strong and aromatic', price: '$3.00', image: '/espresso.jpg' }
  ]
};

export default function Menu() {
  return (
    <section>
      <h2>Menu</h2>
      {Object.entries(menuData).map(([section, items]) => (
        <div key={section} className="menu-section">
          <h3>{section}</h3>
          <div className="menu-grid">
            {items.map(i => (
              <div key={i.name} className="menu-card">
                <img
                  src={process.env.PUBLIC_URL + "/assets" + i.image}
                  alt={i.name}
                  className="menu-img"
                />
                <div className="menu-info">
                  <strong>{i.name}</strong>
                  <p className="muted">{i.desc}</p>
                  <div className="price">{i.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}