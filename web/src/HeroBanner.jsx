
import { useState, useEffect } from "react";
import "./HeroBanner.css";

const banners = [
  {
    id: 1,
    title: "The New KTM 390 Adventure",
    subtitle: "Built for the thrill of exploration.",
    image: "/images/ktm.jpg",
    buttonText: "Explore Now",
  },
  {
    id: 2,
    title: "Royal Enfield Himalayan",
    subtitle: "Explore beyond boundaries.",
    image: "/images/himalayan.jpg",
    buttonText: "Know More",
  },
  {
    id: 3,
    title: "New Yamaha R15",
    subtitle: "Experience the thrill of racing.",
    image: "/images/yamaha.jpg",
    buttonText: "Discover Now",
  },
];

function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Next banner
  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % banners.length
    );
  };

  // Previous banner
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + banners.length) % banners.length
    );
  };

  // Automatic sliding
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentBanner = banners[currentIndex];

  return (
    <div className="hero-banner">

      <img
        src={currentBanner.image}
        alt={currentBanner.title}
        className="banner-image"
      />

      <div className="banner-overlay"></div>

      <div className="banner-content">
        <h1>{currentBanner.title}</h1>

        <p>{currentBanner.subtitle}</p>

        <button>
          {currentBanner.buttonText}
        </button>
      </div>

      <button
        className="arrow prev"
        onClick={prevSlide}
      >
        &#10094;
      </button>

      <button
        className="arrow next"
        onClick={nextSlide}
      >
        &#10095;
      </button>

      <div className="banner-dots">
        {banners.map((banner, index) => (
          <button
            key={banner.id}
            className={currentIndex === index ? "dot active" : "dot"}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

    </div>
  );
}

export default HeroBanner;
