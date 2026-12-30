
import { useState } from 'react'
import Bikecard from './bike_card';
import './App.css'
import Ticker from "./Ticker";
import Navbar from './Navbar';
import Footer from './Footer';
import HeroBanner from './HeroBanner';
import Display_Brand_logos from './Brandname';
const bikes = [
    { id: 1, name: "Yamaha", price: 1000, bike_image: "/download.jpg" },
    { id: 2, name: "Honda", price: 2000, bike_image: "/download.jpg" },
    { id: 3, name: "Suzuki", price: 3000, bike_image: "/download.jpg" },
];

function App() {
    return (
        <div className="App">
           <Navbar />
            <Ticker />
            <HeroBanner />
            <Display_Brand_logos /> 
            <h1>Bike List</h1>

            {bikes.map((bike) => (
                <Bikecard key={bike.id} bike={bike} />
            ))}

            <Footer />
 </div>
    );
}


export default App;
