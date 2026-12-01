import ImageCarousel from './components/ImageCarousel';
import { travelImages } from './data/images';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <div className="ambient-glow ambient-glow-left" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-right" aria-hidden="true" />

      <main className="app-main">
        <header className="app-header">
          <span className="app-eyebrow">Curated Destinations</span>
          <h1 className="app-heading">Explore the World</h1>
          <p className="app-subtitle">
            Discover beautiful destinations through an interactive image carousel.
          </p>
        </header>

        <ImageCarousel images={travelImages} autoPlayInterval={3000} />
      </main>
    </div>
  );
}

export default App;
