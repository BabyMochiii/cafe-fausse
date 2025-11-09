import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Reservations from './pages/Reservations';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Newsletter from './pages/Newsletter';

export default function App() {
  const [route, setRoute] = React.useState('home');
  return (
    <div>
      <Navbar onNavigate={setRoute} />
      <main style={{padding: '1rem'}}>
        {route === 'home' && <Home />}
        {route === 'menu' && <Menu />}
        {route === 'reservations' && <Reservations />}
        {route === 'about' && <About />}
        {route === 'gallery' && <Gallery />}
        {route === 'newsletter' && <Newsletter />}
      </main>
      <footer style={{textAlign:'center', padding:'1rem', borderTop:'1px solid #eee'}}>
        © Café Fausse
      </footer>
    </div>
  );
}