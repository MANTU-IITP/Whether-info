import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import WeatherBackground from "./WeatherBackground";
import "./App.css";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 24.84,
        temp: 25.05,
        tempMin: 25.05,
        tempMax: 25.05,
        humidity: 47,
        weather: "haze",
        windSpeed: 3.09,
        pressure: 1012,
        icon: "01d"
    });

    const updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div className="weather-app-container">
            <WeatherBackground weather={weatherInfo.weather} />
            <div className="weather-content">
                <h1 className="app-title">WeatherWave</h1>
                <SearchBox updateInfo={updateInfo} />
                <InfoBox info={weatherInfo} />
            </div>
        </div>
    );
}
