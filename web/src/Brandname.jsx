
import { useState, useEffect } from "react";

function BrandList() {

    // Stores all brands
    const [brands, setBrands] = useState([]);

    // Runs when the component loads
    useEffect(() => {

        async function getBrands() {

            // Ask backend for brand data
            const response = await fetch(
                "http://localhost:5000/api/brands"
            );

            // Convert response into JavaScript data
            const data = await response.json();

            // Store all brands
            setBrands(data);
        }

        getBrands();

    }, []);

    return (
        <div>

            <h2>Browse Bikes By Brand</h2>

            {brands.map((brand) => (

                <div key={brand._id}>

                    <img
                        src={brand.logo}
                        alt={brand.name}
                        width="80"
                    />

                    <p>{brand.name}</p>

                </div>

            ))}

        </div>
    );
}

export default BrandList;