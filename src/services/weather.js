import axios from 'axios';

// Coordenadas de Delicias, Chihuahua, México
const LATITUDE = 28.19;
const LONGITUDE = -105.47;

// Usamos una API gratuita y sin necesidad de registro llamada Open-Meteo
const API_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&current=temperature_2m,weather_code,wind_speed_10m&timezone=America%2FMazatlan`;

export const getWeather = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error al obtener el clima:", error);
    return null; // Devuelve null si hay un error
  }
};

// Función para traducir el código del clima a algo legible y dar un consejo
export const interpretWeather = (weatherData) => {
    if (!weatherData || !weatherData.current) {
        return {
            icon: '❓',
            description: 'No se pudo obtener el clima.',
            recommendation: 'Revisa tu conexión o intenta más tarde.',
            temp: 'N/A',
            wind: 'N/A'
        };
    }

    const { temperature_2m: temp, weather_code: code, wind_speed_10m: wind } = weatherData.current;
    let icon = '';
    let description = '';
    let recommendation = '';

    if ([0, 1].includes(code)) {
        icon = '☀️';
        description = 'Despejado';
        recommendation = '¡Día perfecto para un lustre impecable!';
    } else if ([2].includes(code)) {
        icon = '⛅';
        description = 'Parcialmente Nublado';
        recommendation = '¡Excelente día para bolear tus zapatos!';
    } else if ([3].includes(code)) {
        icon = '☁️';
        description = 'Nublado';
        recommendation = 'Buen día para un lustre, no hay sol que moleste.';
    } else if ([45, 48].includes(code)) {
        icon = '🌫️';
        description = 'Niebla';
        recommendation = 'Cuidado con la humedad, pero se puede bolear.';
    } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
        icon = '🌧️';
        description = 'Lluvia';
        recommendation = '¡Peligro de charcos! Mejor espera a que pase la lluvia.';
    } else if ([95, 96, 99].includes(code)) {
        icon = '⛈️';
        description = 'Tormenta';
        recommendation = '¡Alerta de lluvia fuerte! Mantén tu calzado a salvo.';
    } else {
        icon = '❓';
        description = 'Clima Desconocido';
        recommendation = 'Revisa el cielo por si acaso.';
    }
    
    if (wind > 25) { // si el viento es mayor a 25 km/h
        recommendation += ' ¡Hay mucho viento, cuidado con el polvo!';
    }

    return {
        icon,
        description,
        recommendation,
        temp: `${Math.round(temp)}°C`,
        wind: `${Math.round(wind)} km/h`
    };
};
