import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import './SearchBox.css';

export default function SearchBox({ updateInfo }) {
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "1e60d2d800bc5d85a1fa72670db5460b";
    
    const getWeatherInfo = async () => {
        try {
            setLoading(true);
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsResponse = await response.json();
            
            if (jsResponse.cod !== 200) {
                throw new Error(jsResponse.message);
            }
            
            let result = {
                city: jsResponse.name,
                temp: jsResponse.main.temp,
                tempMin: jsResponse.main.temp_min,
                tempMax: jsResponse.main.temp_max,
                humidity: jsResponse.main.humidity,
                feelsLike: jsResponse.main.feels_like,
                weather: jsResponse.weather[0].main,
                windSpeed: jsResponse.wind.speed,
                pressure: jsResponse.main.pressure,
                icon: jsResponse.weather[0].icon
            };
            
            return result;
        } catch (err) {
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (evt) => {
        setCity(evt.target.value);
        setError(false);
    };

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        if (!city.trim()) return;
        
        try {
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
            setCity("");
        } catch (err) {
            setError(true);
            console.error("Error fetching weather:", err);
        }
    };

    const handleLocationClick = () => {
        if (navigator.geolocation) {
            setLoading(true);
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    try {
                        const { latitude, longitude } = position.coords;
                        const response = await fetch(
                            `${API_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
                        );
                        const data = await response.json();
                        
                        let result = {
                            city: data.name,
                            temp: data.main.temp,
                            tempMin: data.main.temp_min,
                            tempMax: data.main.temp_max,
                            humidity: data.main.humidity,
                            feelsLike: data.main.feels_like,
                            weather: data.weather[0].main,
                            windSpeed: data.wind.speed,
                            pressure: data.main.pressure,
                            icon: data.weather[0].icon
                        };
                        
                        updateInfo(result);
                    } catch (err) {
                        setError(true);
                    } finally {
                        setLoading(false);
                    }
                },
                () => {
                    setError(true);
                    setLoading(false);
                }
            );
        }
    };

    return (
        <div className='search-container'>
            <form onSubmit={handleSubmit} className="search-form">
                <div className="input-group">
                    <TextField
                        id="city"
                        label="Enter city name"
                        variant="outlined"
                        required
                        value={city}
                        onChange={handleChange}
                        fullWidth
                        size="small"
                        disabled={loading}
                    />
                    <Button
                        variant="contained"
                        type="submit"
                        color="primary"
                        startIcon={<SearchIcon />}
                        disabled={loading}
                    >
                        {loading ? "Searching..." : "Search"}
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={handleLocationClick}
                        startIcon={<LocationOnIcon />}
                        disabled={loading}
                    >
                        My Location
                    </Button>
                </div>
                {error && <p className="error-message">City not found. Please try again.</p>}
            </form>
        </div>
    );
}