import React, { useState } from 'react';
import styled from 'styled-components';
import BookingModal from '../components/BookingModal'; // Importamos nuestro nuevo modal

// --- Los componentes con estilos no cambian, solo el botón ---
const ContentContainer = styled.div`
  background-color: rgba(255, 255, 255, 0.9); padding: 2.5rem; border-radius: 0.5rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1); backdrop-filter: blur(10px); animation: fadeIn 0.8s ease-out forwards;
`;
const Title = styled.h2`
  font-size: 2.25rem; font-weight: 700; margin-bottom: 2.5rem; color: #4a2e1d; font-family: 'Roboto Slab', serif; text-align: center;
`;
const ServicesGrid = styled.div`
  display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;
`;
const ServiceCard = styled.div`
  border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 1.5rem; background-color: #f9fafb; display: flex; flex-direction: column; transition: box-shadow 0.3s ease-in-out;
  &:hover { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1); }
`;
const ServiceTitle = styled.h3`
  font-size: 1.5rem; font-weight: 700; margin-top: 0; margin-bottom: 0.5rem; color: #c2410c; font-family: 'Roboto Slab', serif;
`;
const ServiceDescription = styled.p`
  color: #4b5563; margin-bottom: 1rem; flex-grow: 1;
`;
const ServicePrice = styled.div`
  margin-bottom: 1rem; text-align: center; font-weight: 700; color: #1f2937;
  font-size: ${props => (props.isSimplePrice ? '2rem' : '1.125rem')};
`;

// --- El botón ahora es un <button> normal, no un <Link> ---
const SelectButton = styled.button`
  margin-top: auto;
  background-color: #4a2e1d;
  color: white;
  font-weight: 700;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  text-align: center;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease-in-out;

  &:hover {
    background-color: #c2410c;
  }
`;

// --- El componente principal de la página ---
const Servicios = () => {
    // Nuevos estados para controlar el modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);

    const services = [
        { title: "Boleada o Lustrado Común", desc: "El servicio clásico y básico de toda la vida para mantener tu calzado impecable.", price: "$50 MXN" },
        { title: "Cambio de Color (Pintura Común)", desc: "Pintura nacional para renovar tus zapatos. <strong style='color: #dc2626;'>Este servicio no tiene garantía.</strong>", price: "Calzado/Botín: $100<br/>Bota Larga: $150" },
        { title: "Cambio de Color (Pintura Americana)", desc: "Pintura de importación, más espesa y duradera para un acabado superior y con garantía.", price: "Calzado/Botín: $200<br/>Bota Larga: $250" },
        { title: "Limpieza de Tenis", desc: "Limpieza profunda, desinfección y mantenimiento para tus tenis deportivos o casuales.", price: "Precio a cotizar" },
        { title: "Trabajos Especiales", desc: "Restauración en artículos de piel como monturas, chamarras, bolsas, etc.", price: "Precio a cotizar" },
    ];

    // Función que se ejecuta al hacer clic en "Seleccionar"
    const handleSelectService = (service) => {
        setSelectedService(service);
        setIsModalOpen(true);
    };
    
    return (
        <>
            <ContentContainer>
                <Title>Nuestros Servicios</Title>
                <ServicesGrid>
                    {services.map((service, index) => (
                        <ServiceCard key={index}>
                            <ServiceTitle>{service.title}</ServiceTitle>
                            <ServiceDescription dangerouslySetInnerHTML={{ __html: service.desc }} />
                            <ServicePrice isSimplePrice={service.price.includes("MXN")} dangerouslySetInnerHTML={{ __html: service.price }} />
                            <SelectButton onClick={() => handleSelectService(service)}>
                                Seleccionar
                            </SelectButton>
                        </ServiceCard>
                    ))}
                </ServicesGrid>
            </ContentContainer>

            {/* El modal solo se renderiza si isModalOpen es true */}
            {isModalOpen && <BookingModal service={selectedService} onClose={() => setIsModalOpen(false)} />}
        </>
    );
};

export default Servicios;

