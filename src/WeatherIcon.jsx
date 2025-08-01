export default function WeatherIcon({ iconCode }) {
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    
    return (
        <div className="weather-icon">
            <img src={iconUrl} alt="Weather icon" />
        </div>
    );
}