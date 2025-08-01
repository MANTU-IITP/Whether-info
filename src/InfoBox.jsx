import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import WeatherIcon from "./WeatherIcon";

export default function InfoBox({ info }) {
    const getWeatherDescription = (weather) => {
        const descriptions = {
            "Clear": "Sunny and clear skies",
            "Clouds": "Cloudy with occasional breaks",
            "Rain": "Rainy with possible showers",
            "Thunderstorm": "Thunderstorms expected",
            "Snow": "Snowfall likely",
            "Mist": "Misty with reduced visibility",
            "Haze": "Hazy conditions",
            "Fog": "Foggy with poor visibility"
        };
        return descriptions[info.weather] || "Weather conditions normal";
    };

    return (
        <div className="info-container">
            <Card className="weather-card">
                <CardContent>
                    <div className="weather-header">
                        <Typography variant="h4" component="div" className="city-name">
                            {info.city}
                        </Typography>
                        <Typography variant="subtitle1" color="text.secondary">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </Typography>
                    </div>
                    
                    <div className="weather-main">
                        <div className="weather-icon-temp">
                            <WeatherIcon iconCode={info.icon} />
                            <Typography variant="h2" className="current-temp">
                                {Math.round(info.temp)}°C
                            </Typography>
                        </div>
                        
                        <Typography variant="body1" className="weather-description">
                            {getWeatherDescription(info.weather)}
                        </Typography>
                    </div>
                    
                    <div className="weather-details">
                        <div className="detail-item">
                            <Typography variant="body2">Feels Like</Typography>
                            <Typography variant="body1" className="detail-value">{Math.round(info.feelsLike)}°C</Typography>
                        </div>
                        
                        <div className="detail-item">
                            <Typography variant="body2">Humidity</Typography>
                            <Typography variant="body1" className="detail-value">{info.humidity}%</Typography>
                        </div>
                        
                        <div className="detail-item">
                            <Typography variant="body2">Wind</Typography>
                            <Typography variant="body1" className="detail-value">{info.windSpeed} m/s</Typography>
                        </div>
                        
                        <div className="detail-item">
                            <Typography variant="body2">Pressure</Typography>
                            <Typography variant="body1" className="detail-value">{info.pressure} hPa</Typography>
                        </div>
                        
                        <div className="detail-item">
                            <Typography variant="body2">Min Temp</Typography>
                            <Typography variant="body1" className="detail-value">{Math.round(info.tempMin)}°C</Typography>
                        </div>
                        
                        <div className="detail-item">
                            <Typography variant="body2">Max Temp</Typography>
                            <Typography variant="body1" className="detail-value">{Math.round(info.tempMax)}°C</Typography>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}