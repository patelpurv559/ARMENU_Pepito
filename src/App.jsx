import React, { useState } from 'react';
import FoodCard from './components/FoodCard';
import ARModal from './components/ARModal';
import './index.css';

const menuData = [
  {
  id: 1,
  name: 'Pepito Margherita Pizza',
  description: 'Fresh mozzarella, basil and house tomato sauce.',
  price: '₹399',
    image: '/images/margherita-pizza.png',
  modelUrl: '/models/margherita-pizza.glb'
},
  { id: 2, name: 'Paneer Dori Kabab', description: 'Loaded with mozzarella, fresh basil, and premium toppings.', price: '₹399', image: '/images/paneer-dori-kababa.jpg', modelUrl: '/models/paneer-dori-kebab.glb' },
  { id: 3, name: 'White Sauce Pasta', description: 'Creamy, rich penne tossed in authentic Italian herbs.', price: '₹299', image: '/images/pasta.jpg', modelUrl: '/models/white-pasta.glb' },
  { id: 4, name: 'Ishaara Butter Chicken', description: 'Crafted roasted espresso topped with rich vanilla scoop.', price: '₹149', image: '/images/ishaara-butter-chicken.jpg', modelUrl: '/models/Butter_Chiken.glb' },
];

function App() {
  const [activeModel, setActiveModel] = useState(null);
  const scrollToMenu = () => document.getElementById('foods')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="app-shell" id="top">
      <header className="site-header" id="navbar">
        <a className="brand" href="#top" aria-label="Pepito home">
          <span className="brand-symbol" aria-hidden="true">P</span>
          <span className="brand-copy"><strong>pepito</strong><small>THE GOOD LIFE, SERVED</small></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#hero">Home</a>
          <a className="nav-link" href="#foods">Menu</a>
          <a className="nav-link" href="#features">The experience</a>
        </nav>
        <button className="header-cta" onClick={scrollToMenu}>Explore menu <span aria-hidden="true">↗</span></button>
      </header>

      <main>
        <section className="hero" id="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="olive-dot" /> A table full of possibility</p>
            <h1>Come for the<br /><em>good feeling.</em></h1>
            <p className="hero-description">A little Mediterranean spirit, a lot of flavour. Explore Pepito favourites in 3D and see what feels right for your table.</p>
            <button className="btn-primary" onClick={scrollToMenu}>Explore Pepito <span aria-hidden="true">→</span></button>
            <p className="hero-note"><span aria-hidden="true">✳</span> Made for long lunches and one-more-bite moments.</p>
          </div>
          <div className="hero-visual" role="img" aria-label="A freshly served Pepito favourite">
            <img src="/images/pizza.jpg" alt="Freshly served Italian pizza" />
            <div className="hero-image-shade" />
            <div className="image-caption"><span>Fresh from our kitchen</span><strong>See it before you savour it.</strong></div>
            <div className="hero-stamp" aria-hidden="true"><span>GOOD FOOD</span><b>✳</b><span>GOOD MOOD</span></div>
          </div>
        </section>

        <section className="menu-section" id="foods">
          <div className="section-topline"><span>01 / The menu</span><span>Made to bring people together</span></div>
          <div className="section-heading-row">
            <div><p className="section-kicker">A few house favourites</p><h2>Find your <em>something.</em></h2></div>
            <p className="section-intro">Take a closer look at the dishes. Choose “View in AR” to place a 3D preview on your table.</p>
          </div>
          <div className="food-grid">
            {menuData.map((item) => <FoodCard key={item.id} item={item} onOpenAR={setActiveModel} />)}
          </div>
        </section>

        <section className="viewer-story" id="viewer">
          <div className="viewer-story-mark" aria-hidden="true">✳</div>
          <div className="viewer-story-copy">
            <p className="section-kicker">A little table magic</p>
            <h2>See it. Spin it.<br /><em>Make it yours.</em></h2>
            <p>Open any dish in 3D, explore every angle, then launch AR to see how it looks in your own space.</p>
          </div>
          <button className="viewer-story-link" onClick={scrollToMenu}>Choose a dish <span aria-hidden="true">↗</span></button>
          <div className="viewer-orbit" aria-hidden="true"><span className="orbit-ring ring-one" /><span className="orbit-ring ring-two" /><span className="orbit-center">P</span><span className="orbit-leaf">✳</span></div>
        </section>

        <section className="features-section" id="features">
          <div className="section-topline"><span>02 / Your Pepito moment</span><span>Thoughtful down to the details</span></div>
          <div className="features-grid">
            <article className="feature-item"><span className="feature-number">01</span><span className="feature-icon" aria-hidden="true">◉</span><h3>A closer look</h3><p>Explore each dish as an interactive 3D preview before you decide.</p></article>
            <article className="feature-item"><span className="feature-number">02</span><span className="feature-icon" aria-hidden="true">⌖</span><h3>Right on your table</h3><p>Use AR to place your chosen dish in your space and see it at scale.</p></article>
            <article className="feature-item"><span className="feature-number">03</span><span className="feature-icon" aria-hidden="true">✳</span><h3>Easy to explore</h3><p>Browse the menu, check the details, and open a preview in a tap.</p></article>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <a className="brand footer-brand" href="#top" aria-label="Pepito home"><span className="brand-symbol" aria-hidden="true">P</span><span className="brand-copy"><strong>pepito</strong><small>THE GOOD LIFE, SERVED</small></span></a>
        <span className="footer-note">Good food. Good company. A little closer.</span>
        <a className="back-top" href="#top">Back to top ↑</a>
      </footer>

      <ARModal modelUrl={activeModel} onClose={() => setActiveModel(null)} />
    </div>
  );
}

export default App;
