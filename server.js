import express from "express";

const app=express();
app.get("/health",(req,res)=>{
    res.send("Server is running")
} );

const bikes=[
    {id:1, name:"Yamaha", price:1000},
    {id:2, name:"Honda", price:2000},
    {id:3, name:"Suzuki", price:3000},
]

app.get("/bikes", (req, res) => {
    res.json(bikes);
});

app.get("/bikes/:id",(req,res)=>{
    const id =Number(req.params.id)
    const bike = bikes.find(b => b.id === id)
    if (!bike) {
        return res.status(404).json({ error: "Bike not found" });
    }
    res.json(bike);
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});