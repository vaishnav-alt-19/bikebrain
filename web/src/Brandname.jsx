import { useState, useEffect, useRef } from "react";
import "./Brandname.css";

function BrandList() {
    const [brands, setBrands] = useState([]);
    const [paused, setPaused] = useState(false);
    const trackRef = useRef(null);

    // Get brands from the backend
    useEffect(() => {
        async function getBrands() {
            try {
                const response = await fetch("http://localhost:5000/api/brands");
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                setBrands(await response.json());
            } catch (error) {
                console.error("Could not load brands:", error);
            }
        }

        getBrands();
    }, []);

    // Move the slider: 1 = next, -1 = previous
    const slide = (direction) => {
        const track = trackRef.current;
        if (!track) return;
        const end = track.scrollWidth - track.clientWidth;

        if (direction === 1 && track.scrollLeft >= end - 5) {
            track.scrollTo({ left: 0, behavior: "smooth" });
        } else if (direction === -1 && track.scrollLeft <= 5) {
            track.scrollTo({ left: end, behavior: "smooth" });
        } else {
            track.scrollBy({
                left: direction * track.clientWidth * 0.8,
                behavior: "smooth",
            });
        }
    };

    // Auto slide every 3 seconds, pause on hover
    useEffect(() => {
        if (paused) return;
        const interval = setInterval(() => slide(1), 3000);
        return () => clearInterval(interval);
    }, [paused]);

    return (
        <section className="brands">
            <h2>Browse Bikes By Brand</h2>

            <div
                className="brand-slider"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                <button className="brand-arrow" onClick={() => slide(-1)} aria-label="Previous">
                    ❮
                </button>

                <div className="brand-track" ref={trackRef}>
                    {brands.map((brand) => (
                        <div key={brand._id} className="brand-card">
                            <img src={brand.logo} alt={brand.name} />
                            <p>{brand.name}</p>
                        </div>
                    ))}
                </div>

                <button className="brand-arrow" onClick={() => slide(1)} aria-label="Next">
                    ❯
                </button>
            </div>
        </section>
    );
}

export default BrandList;