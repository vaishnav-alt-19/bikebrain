function Bikecard({bike}){
return(
    <div>
        <h2>{bike.name}</h2>
        <h2>{bike.price}</h2>
        <img src={bike.bike_image} alt={bike.name} />
    </div>
);
}


export default Bikecard;