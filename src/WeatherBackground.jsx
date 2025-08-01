export default function WeatherBackground({ weather }) {
    const getBackgroundClass = () => {
        switch (weather) {
            case "Clear":
                return "clear-bg";
            case "Clouds":
                return "clouds-bg";
            case "Rain":
                return "rain-bg";
            case "Thunderstorm":
                return "thunderstorm-bg";
            case "Snow":
                return "snow-bg";
            default:
                return "default-bg";
        }
    };

    return <div className={`weather-background ${getBackgroundClass()}`}></div>;
}