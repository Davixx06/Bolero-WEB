import React from 'react';
import styled from 'styled-components';
import WeatherWidget from '../components/WeatherWidget'; // Importamos el widget

// --- El resto de tus styled-components para esta página se quedan igual ---
const ContentContainer = styled.div`
  background-color: rgba(255, 255, 255, 0.9);
  padding: 2.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  animation: fadeIn 0.8s ease-out forwards;
`;

const Title = styled.h2`
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #4a2e1d;
  font-family: 'Roboto Slab', serif;
`;

const Subtitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  margin-top: 2rem;
  color: #4a2e1d;
  font-family: 'Roboto Slab', serif;
`;

const Paragraph = styled.p`
  margin-bottom: 1.5rem;
  font-size: 1.125rem;
  line-height: 1.75;
  color: #374151;
`;

const Divider = styled.div`
  margin-top: 2rem;
  border-top: 2px solid #d4af37; /* Un tono dorado/ámbar */
  padding-top: 1.5rem;
`;

const InfoList = styled.ul`
  list-style: none;
  padding: 0;
  font-size: 1.125rem;
  & > li {
    margin-bottom: 0.75rem;
  }
`;

// --- El componente principal de la página ---
const Inicio = () => {
  return (
    // Usamos un Fragmento <> para poder tener dos componentes principales
    <>
      <WeatherWidget />
      <ContentContainer>
        <Title>El Arte de la Tradición Familiar</Title>
        <Paragraph>
          El negocio comenzo aproximadamente en 1975 en cuidad Delicias Chihuahua en la plaza carranza con Manuel Melendez Melendez quien era conocido por ser el primer bolero en toda la cuidad y tambien conocido como el soli(solitario) pues el aparte de ser un bolero y enseñar a sus hijos el oficio y sus hijos a sus nietos tambien el trabajaba en las cantinas tocando su guitarra solo en algunas ocasiones acompañado por camaradas que al igual que el buscaban ganarse el pan en aquel entonces el se gano fama y respeto por su trabajo y dedicacion a su oficio. pues la moyoria de la clientela tambien le pedian que tocara su guitarra y cantar algunas canciones en el negocio que el gustosamente lo hacia.
        </Paragraph>
        <Paragraph>
          Hoy, esa tradición continúa con su hijo y nietos, Roberto Melendez Dueñez y David Melendez que siguen ofreciendo el mismo servicio con la misma dedicación y pasión que su padre y abuelo les enseñó. Con más de 40 años de experiencia, El Bolero de la Plaza sigue siendo un referente en la ciudad por la gente que le llego a conocer y por las nuevas generaciones que buscan un servicio de calidad y confianza.
      </Paragraph>
      
        
        <Divider>
          <Subtitle>Información del Negocio</Subtitle>
          <InfoList>
            <li><strong>Encargado Actual:</strong>David Melendez 26 años Experiencia 11 años</li>
            <li><strong>Tiempo en Servicio:</strong> Más de 40 años de tradición familiar.</li>
            <li><strong>Localización:</strong> Plaza Carranza, Calle central hacia el relog publico con punto de referencia el tin tan y un local de autos.</li>
          </InfoList>
        </Divider>
      </ContentContainer>
    </>
  );
};

export default Inicio;

