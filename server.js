const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// API route
app.post("/recommend", (req, res) => {
    const { soil, temp, rainfall } = req.body;

    let crop = "";

    if (soil === "clay") {
        crop = rainfall > 200 ? "Rice 🌾" : "Wheat 🌿";
    } 
    else if (soil === "sandy") {
        crop = temp > 30 ? "Millet 🌱" : "Groundnut 🥜";
    } 
    else if (soil === "loamy") {
        crop = rainfall > 150 ? "Sugarcane 🍃" : "Maize 🌽";
    } 
    else {
        crop = "Invalid input";
    }

    res.json({ crop });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});