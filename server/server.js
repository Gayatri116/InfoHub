import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// 🌦 Weather API
// 🌦 Weather API (no key needed alternative)
app.get("/api/weather/:city", async (req, res) => {
    const { city } = req.params;
    try {
      const response = await axios.get(
        `https://wttr.in/${city}?format=j1`
      );
  
      // wttr.in returns nested weather data, so let's extract useful info
      const current = response.data.current_condition[0];
      res.json({
        city,
        temperature: current.temp_C,
        condition: current.weatherDesc[0].value,
        humidity: current.humidity,
        windSpeed: current.windspeedKmph,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });
  

app.get("/", (req, res) => {
  res.send("Welcome to InfoHub Backend");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
