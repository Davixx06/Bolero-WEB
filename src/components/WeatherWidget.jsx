import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { getWeather, interpretWeather } from '../services/weather';

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

const WidgetContainer = styled.div`
  background: linear-gradient(135deg, #4a2e1d, #6d4c41);
  color: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  margin-bottom: 2rem;
  text-align: center;
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  border: 2px solid #d4af37;
`;

const LoadingState = styled(WidgetContainer)`
    animation: ${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
`;


const WeatherInfo = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
`;

const WeatherIcon = styled.div`
  font-size: 4rem;
`;

const Temperature = styled.div`
  font-size: 3rem;
  font-weight: 700;
  font-family: 'Roboto Slab', serif;
`;

const Details = styled.div`
  font-size: 1rem;
  text-align: left;
`;

const Recommendation = styled.p`
  margin-top: 1.5rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: #ffeb3b; /* Un amarillo brillante */
  font-style: italic;
`;

const WeatherWidget = () => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWeather = async () => {
            const data = await getWeather();
            const interpretedData = interpretWeather(data);
            setWeather(interpretedData);
            setLoading(false);
        };

        fetchWeather();
    }, []);

    if (loading) {
        return <LoadingState>Cargando el clima de Delicias...</LoadingState>;
    }

    if (!weather) {
        return <WidgetContainer>No se pudo cargar el clima.</WidgetContainer>;
    }

    return (
        <WidgetContainer>
            <WeatherInfo>
                <WeatherIcon>{weather.icon}</WeatherIcon>
                <Temperature>{weather.temp}</Temperature>
                <Details>
                    <p><strong>Clima:</strong> {weather.description}</p>
                    <p><strong>Viento:</strong> {weather.wind}</p>
                </Details>
            </WeatherInfo>
            <Recommendation>{weather.recommendation}</Recommendation>
        </WidgetContainer>
    );
};

export default WeatherWidget;
