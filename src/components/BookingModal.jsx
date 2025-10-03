import React, { useState } from 'react';
import styled from 'styled-components';

// --- Estilos para el Modal y sus elementos ---
const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
`;

const ModalContent = styled.div`
  background-color: white;
  padding: 2rem;
  border-radius: 0.5rem;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  text-align: center;
`;

const Question = styled.h3`
  font-family: 'Roboto Slab', serif;
  color: #4a2e1d;
  margin-top: 0;
`;

const OptionButton = styled.button`
  display: block;
  width: 100%;
  background-color: #f3f4f6;
  border: 1px solid #d1d5db;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 0.5rem;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #e5e7eb;
  }
`;

const InfoText = styled.p`
  color: #4b5563;
  line-height: 1.6;
  white-space: pre-wrap; /* Para respetar los saltos de línea */
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid #d1d5db;
  font-size: 1rem;
  margin: 1rem 0;
`;

const ActionButton = styled.button`
  background-color: #4a2e1d;
  color: white;
  font-weight: 700;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  margin-top: 1rem;
`;

const ErrorText = styled.p`
    color: red;
    font-weight: bold;
`;

// --- El Componente del Modal ---
const BookingModal = ({ service, onClose }) => {
    const [step, setStep] = useState('serviceType');
    const [bookingDetails, setBookingDetails] = useState({
        serviceName: service.title,
        serviceType: '',
        location: '',
        address: '',
        paymentMethod: '',
        time: '',
        clientName: '',
        pairCount: '',
    });
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState('');

    const handleSelect = (field, value) => {
        setBookingDetails(prev => ({ ...prev, [field]: value }));
    };

    const sendWhatsAppMessage = (details) => {
        const boleroNumber = "526395493948"; // Tu número de WhatsApp
        let message = `*NUEVA CITA - ${details.serviceName}*\n\n`;

        if (details.serviceType === 'Presencial') {
            message += `*Tipo:* Servicio Presencial\n`;
            message += `*Cliente:* ${details.clientName}\n`;
            message += `*Pares:* ${details.pairCount}\n`;
            message += `*Horario de Cita:* ${details.time}\n`;
        } else { // Domicilio
            message += `*Tipo:* Servicio a Domicilio\n`;
            message += `*Cliente:* ${details.clientName}\n`;
            message += `*Ubicación:* ${details.location}\n`;
            message += `*Dirección:* ${details.address}\n`;
            message += `*Horario de Recolección:* ${details.time}\n`;
            message += `*Método de Pago:* ${details.paymentMethod}\n`;
        }
        
        const url = `https://wa.me/${boleroNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
        onClose();
    };

    const renderStep = () => {
        switch (step) {
            case 'serviceType':
                return (
                    <>
                        <Question>¿Cómo prefieres el servicio?</Question>
                        <OptionButton onClick={() => { handleSelect('serviceType', 'A Domicilio'); setStep('location'); }}>Servicio a Domicilio</OptionButton>
                        <OptionButton onClick={() => { handleSelect('serviceType', 'Presencial'); setStep('presencial_name'); }}>Servicio Presencial</OptionButton>
                    </>
                );
            
            // --- Flujo a Domicilio ---
            case 'location':
                return (
                    <>
                        <Question>¿Tu domicilio se encuentra en?</Question>
                        <OptionButton onClick={() => { handleSelect('location', 'Delicias'); setStep('delicias_info'); }}>Delicias</OptionButton>
                        <OptionButton onClick={() => { handleSelect('location', 'Meoqui'); setStep('outside_info'); }}>Meoqui</OptionButton>
                        <OptionButton onClick={() => { handleSelect('location', 'Rosales'); setStep('outside_info'); }}>Rosales</OptionButton>
                        <OptionButton onClick={() => { handleSelect('location', 'Saucillo'); setStep('outside_info'); }}>Saucillo</OptionButton>
                    </>
                );
            case 'delicias_info':
                return (
                    <>
                        <Question>Servicio en Delicias</Question>
                        <InfoText>El costo extra por par dentro de la ciudad es de $25 pesos. Dependiendo de la distancia y número de pares, el costo puede variar. El bolero te lo hará saber en tu domicilio.</InfoText>
                        <ActionButton onClick={() => setStep('address')}>Entendido</ActionButton>
                    </>
                );
            case 'outside_info':
                return (
                    <>
                        <Question>Servicio Fuera de Delicias</Question>
                        <InfoText>Recuerda que estas opciones solo están disponibles arriba de 4 pares de calzado por el costo extra y el tiempo de llegada.</InfoText>
                        <Question>¿Aceptas esta condición?</Question>
                        <OptionButton onClick={() => setStep('address')}>Sí, acepto</OptionButton>
                        <OptionButton onClick={onClose}>No, gracias</OptionButton>
                    </>
                );
            case 'address':
                return (
                    <form onSubmit={(e) => { e.preventDefault(); handleSelect('address', inputValue); setStep('payment'); }}>
                        <Question>Escribe tu domicilio completo:</Question>
                        <Input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} required placeholder="Calle, número, colonia, etc." />
                        <ActionButton type="submit">Siguiente</ActionButton>
                    </form>
                );
            case 'payment':
                return (
                    <>
                        <Question>¿Cómo te gustaría pagar?</Question>
                        <OptionButton onClick={() => { handleSelect('paymentMethod', 'Efectivo'); setStep('time'); }}>Efectivo</OptionButton>
                        <OptionButton onClick={() => { handleSelect('paymentMethod', 'Transferencia'); setStep('transfer_info'); }}>Transferencia</OptionButton>
                    </>
                );
            case 'transfer_info':
                return (
                    <>
                        <Question>Pago por Transferencia</Question>
                        <InfoText>
                            Puedes transferir a la siguiente cuenta:
                            **722969020689157207**
                            A nombre de: **David Alberto Melendez Dominguez**

                            Recuerda que la transferencia la puedes hacer al momento de la recolección o de la entrega.
                            **(Advertencia: si el pago no se ve reflejado, no se entregará el calzado)**
                        </InfoText>
                        <ActionButton onClick={() => setStep('time')}>Entendido</ActionButton>
                    </>
                );
            case 'time':
                return (
                    <form onSubmit={(e) => { e.preventDefault(); 
                        const [hour] = inputValue.split(':').map(Number);
                        if (hour >= 8 && (hour < 15 || (hour === 15 && inputValue.split(':')[1] <= 30))) {
                            handleSelect('time', inputValue); setInputValue(''); setStep('client_name'); setError('');
                        } else {
                            setError('Ese horario no está disponible. Por favor, elige entre las 8:00 AM y las 3:30 PM.');
                        }
                    }}>
                        <Question>¿A qué hora quieres que pase el bolero?</Question>
                        <InfoText>Horario de servicio a domicilio: 8:00 AM - 3:30 PM</InfoText>
                        <Input type="time" value={inputValue} onChange={(e) => setInputValue(e.target.value)} required min="08:00" max="15:30" />
                        {error && <ErrorText>{error}</ErrorText>}
                        <ActionButton type="submit">Siguiente</ActionButton>
                    </form>
                );
            case 'client_name':
                 return (
                    <form onSubmit={(e) => { e.preventDefault(); sendWhatsAppMessage({ ...bookingDetails, clientName: inputValue }); }}>
                        <Question>Para finalizar, ¿cuál es tu nombre?</Question>
                        <Input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} required placeholder="Tu nombre completo" />
                        <ActionButton type="submit">Agendar y Enviar a WhatsApp</ActionButton>
                    </form>
                );

            // --- Flujo Presencial ---
            case 'presencial_name':
                return (
                    <form onSubmit={(e) => { e.preventDefault(); handleSelect('clientName', inputValue); setInputValue(''); setStep('presencial_pairs'); }}>
                        <Question>Servicio Presencial</Question>
                        <InfoText>Horario de atención en el local: 8:00 AM a 6:00 PM</InfoText>
                        <Question>¿Cuál es tu nombre completo?</Question>
                        <Input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} required />
                        <ActionButton type="submit">Siguiente</ActionButton>
                    </form>
                );
            case 'presencial_pairs':
                 return (
                    <form onSubmit={(e) => { e.preventDefault(); handleSelect('pairCount', inputValue); setInputValue(''); setStep('presencial_time'); }}>
                        <Question>¿Cuántos pares deseas llevar?</Question>
                        <Input type="number" value={inputValue} onChange={(e) => setInputValue(e.target.value)} required min="1" placeholder="Ej: 2"/>
                        <ActionButton type="submit">Siguiente</ActionButton>
                    </form>
                );
            case 'presencial_time':
                return (
                    <form onSubmit={(e) => { e.preventDefault(); sendWhatsAppMessage({ ...bookingDetails, time: inputValue }); }}>
                        <Question>¿A qué hora te gustaría pasar?</Question>
                        <InfoText>Si deseas un horario extraordinario, puedes escribirlo y lo coordinamos por WhatsApp.</InfoText>
                        <Input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} required placeholder="Ej: 2:00 PM o 'Después de las 7'"/>
                        <ActionButton type="submit">Agendar y Enviar a WhatsApp</ActionButton>
                    </form>
                );
            
            default:
                return <p>Cargando...</p>;
        }
    };

    return (
        <ModalBackdrop onClick={onClose}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
                {renderStep()}
            </ModalContent>
        </ModalBackdrop>
    );
};

export default BookingModal;
