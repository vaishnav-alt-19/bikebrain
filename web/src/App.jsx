
import { useState } from 'react'
import Bikecard from './bike_card';
import './App.css'
import Navbar from './Navbar';
const bikes = [
    { id: 1, name: "Yamaha", price: 1000, bike_image: "/download.jpg" },
    { id: 2, name: "Honda", price: 2000, bike_image: "/download.jpg" },
    { id: 3, name: "Suzuki", price: 3000, bike_image: "/download.jpg" },
];

function App() {
    return (
        <div className="App">
           <Navbar />
            <h1>Bike List</h1>

            {bikes.map((bike) => (
                <Bikecard key={bike.id} bike={bike} />
            ))}
 </div>
    );
}


export default App;
