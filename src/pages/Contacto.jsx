import React from 'react';
import styled from 'styled-components';

// --- aqui se hace lo mamalon Creamos nuestros componentes con estilos ---

const ContentContainer = styled.div`
  background-color: rgba(255, 255, 255, 0.9);
  padding: 3rem 2rem;
  border-radius: 0.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  animation: fadeIn 0.8s ease-out forwards;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #4a2e1d;
  font-family: 'Roboto Slab', serif;
`;

const Paragraph = styled.p`
  font-size: 1.25rem;
  line-height: 1.75;
  color: #374151;
  max-width: 42rem; /* 672px */
  margin: 0 auto 2.5rem auto;
`;

const WhatsAppButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background-color: #25d366; /* Color oficial de WhatsApp */
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  text-decoration: none;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  }

  svg {
    width: 2rem;
    height: 2rem;
  }
`;

const PhoneText = styled.p`
  margin-top: 1.5rem;
  color: #4b5563;
  font-size: 1.125rem;
`;

// --- El componente principal de la página ---
const Contacto = () => {
    // aqui va el mamalon mi numero XD
    const phoneNumber = "5216144648393"; 
    const message = "Hola! Te contacto desde tu página web 'Bolero WEB'. Quisiera información sobre tus servicios.";

    return (
        <ContentContainer>
            <Title>¡Ponte en Contacto!</Title>
            <Paragraph>
                ¿Listo para darle una nueva vida a tu calzado? ¿Necesitas un servicio a domicilio o quieres agendar una cita? <br/>¡La forma más rápida es mandarme un WhatsApp!
            </Paragraph>
            <WhatsAppButton href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.398 1.919 6.166l-.36 1.325 1.35-1.318z"/></svg>
                Chatear por WhatsApp
            </WhatsAppButton>
            <PhoneText>O llámame al: <strong>614-464-83-93</strong></PhoneText>
        </ContentContainer>
    );
};

export default Contacto;

