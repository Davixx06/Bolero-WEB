import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
// Solo necesitamos la DB de firebase, ¡adiós al Storage!
import { db } from '../services/firebase';
import { collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore";
import axios from 'axios'; // Usaremos axios para la subida

// --- CONFIGURACIÓN DE CLOUDINARY ---
// ¡Tus llaves personales ya están aquí!
const CLOUDINARY_CLOUD_NAME = "dmoa7asfw"; 
const CLOUDINARY_UPLOAD_PRESET = "pqptdzvf";


// --- (El resto de tus styled-components se quedan igual) ---
const ModalBackdrop = styled.div`
  position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.7); display: flex; justify-content: center; align-items: center; z-index: 100;
`;
const ModalContent = styled.div`
  background-color: white; padding: 2rem; border-radius: 0.5rem; width: 90%; max-width: 500px; box-shadow: 0 5px 15px rgba(0,0,0,0.3);
`;
const FileInputLabel = styled.label`
  display: block; margin-bottom: 0.5rem; font-weight: 600; color: #374151;
`;
const FileInput = styled.input`
  display: block; width: 100%; margin-bottom: 1rem; padding: 0.5rem; border: 1px solid #ccc; border-radius: 0.375rem;
`;
const TextInput = styled.input`
  width: 100%; padding: 0.75rem; border-radius: 0.375rem; border: 1px solid #d1d5db; font-size: 1rem; margin-bottom: 1.5rem;
`;
const ButtonGroup = styled.div`
  display: flex; gap: 1rem; justify-content: flex-end;
`;
const ContentContainer = styled.div`
  background-color: rgba(255, 255, 255, 0.9); padding: 2.5rem; border-radius: 0.5rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1); backdrop-filter: blur(10px); animation: fadeIn 0.8s ease-out forwards;
`;
const Title = styled.h2`
  font-size: 2.25rem; font-weight: 700; margin-bottom: 1rem; color: #4a2e1d; font-family: 'Roboto Slab', serif;
`;
const StoriesGrid = styled.div`
  display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;
`;
const StoryCard = styled.div`
  border: 1px solid #e5e7eb; border-radius: 0.5rem; overflow: hidden; background-color: white; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
`;
const ImagesContainer = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 0.25rem;
`;
const StoryImage = styled.img`
  width: 100%; height: 12rem; object-fit: cover;
`;
const StoryDescription = styled.p`
  padding: 1rem; font-weight: 600; color: #374151; text-align: center;
`;
const ButtonContainer = styled.div`
  text-align: center; margin-bottom: 3rem;
`;
const ActionButton = styled.button`
  background-color: #f59e0b; color: white; font-weight: 700; padding: 0.75rem 1.5rem; border: none; border-radius: 0.5rem; cursor: pointer; transition: background-color 0.3s ease-in-out;
  &:hover { background-color: #d97706; }
  &:disabled { background-color: #9ca3af; cursor: not-allowed; }
`;
const Divider = styled.hr`
  margin: 3rem 0; border: 0; border-top: 2px solid #d4af37;
`;
const Form = styled.form`
  margin: 2rem auto 2.5rem auto; display: flex; flex-direction: column; gap: 1rem; max-width: 32rem;
`;
const Subtitle = styled.h3`
  font-size: 1.5rem; font-weight: 700; margin-top: 0; margin-bottom: 1.5rem; color: #4a2e1d; font-family: 'Roboto Slab', serif; text-align: center;
`;
const Input = styled.input`
  width: 100%; padding: 0.75rem; border-radius: 0.375rem; border: 1px solid #d1d5db; font-size: 1rem;
`;
const Textarea = styled.textarea`
  width: 100%; padding: 0.75rem; border-radius: 0.375rem; border: 1px solid #d1d5db; font-size: 1rem; min-height: 80px; resize: vertical;
`;
const ReviewsContainer = styled.div`
  display: flex; flex-direction: column; gap: 1.5rem;
`;
const ReviewCard = styled.div`
  background-color: #f3f4f6; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #f59e0b; max-width: 32rem; margin: 0 auto; width: 100%;
`;
const ReviewText = styled.p`
  color: #374151; margin: 0 0 0.5rem 0; font-style: italic;
`;
const ReviewAuthor = styled.p`
  font-weight: 700; text-align: right; color: #4b5563; margin: 0;
`;
const EmptyStateText = styled.p`
  text-align: center; color: #6b7280; margin: 2rem 0; font-size: 1.125rem;
`;

const GaleriaYResenas = () => {
    // (estados... no cambian)
    const [stories, setStories] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reviewName, setReviewName] = useState('');
    const [reviewText, setReviewText] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [beforeFile, setBeforeFile] = useState(null);
    const [afterFile, setAfterFile] = useState(null);
    const [newStoryDescription, setNewStoryDescription] = useState('');

    useEffect(() => {
        // (lógica para traer datos de firestore... no cambia)
        const storiesQuery = query(collection(db, "stories"), orderBy("createdAt", "desc"));
        const unsubscribeStories = onSnapshot(storiesQuery, (snapshot) => {
            setStories(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setLoading(false);
        });
        const reviewsQuery = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
        const unsubscribeReviews = onSnapshot(reviewsQuery, (snapshot) => {
            setReviews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });
        return () => { unsubscribeStories(); unsubscribeReviews(); };
    }, []);

    const handleOpenModal = () => {
        const password = prompt("Ingresa la contraseña de administrador:");
        if (password === "bolero123") {
            setIsModalOpen(true);
        } else {
            alert("Contraseña incorrecta.");
        }
    };
    
    // ¡NUEVA FUNCIÓN DE SUBIDA A CLOUDINARY!
    const handleUpload = async (e) => {
        e.preventDefault();
        if (!beforeFile || !afterFile || !newStoryDescription) {
            alert("Por favor, selecciona ambas imágenes y añade una descripción.");
            return;
        }
        setUploading(true);
        try {
            const uploadFile = async (file) => {
                const formData = new FormData();
                formData.append('file', file);
                formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
                
                const response = await axios.post(
                    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
                    formData
                );
                return response.data.secure_url;
            };

            const beforeUrl = await uploadFile(beforeFile);
            const afterUrl = await uploadFile(afterFile);
            
            await addDoc(collection(db, "stories"), {
                before: beforeUrl,
                after: afterUrl,
                description: newStoryDescription,
                createdAt: new Date()
            });

            setIsModalOpen(false);
            setUploading(false);
        } catch (error) {
            console.error("Error al subir a Cloudinary:", error);
            alert("Hubo un error al subir las imágenes.");
            setUploading(false);
        }
    };

    const handleAddReview = async (e) => {
        // (esta función no cambia)
        e.preventDefault();
        if (reviewName && reviewText) {
            await addDoc(collection(db, "reviews"), { name: reviewName, text: reviewText, createdAt: new Date() });
            setReviewName('');
            setReviewText('');
        }
    };


    if (loading) {
        return <p style={{textAlign: 'center', color: 'white', fontSize: '1.25rem', padding: '2.5rem'}}>Cargando galería...</p>;
    }

    return (
        <>
            <ContentContainer>
                <Title>Trabajos Recientes</Title>
                {stories.length === 0 ? (<EmptyStateText>Aún no hay trabajos para mostrar.</EmptyStateText>) 
                : (<StoriesGrid>
                    {stories.map(story => (
                        <StoryCard key={story.id}>
                            <ImagesContainer>
                               <StoryImage src={story.before} alt="Antes" />
                               <StoryImage src={story.after} alt="Después" />
                            </ImagesContainer>
                            <StoryDescription>{story.description}</StoryDescription>
                        </StoryCard>
                    ))}
                </StoriesGrid>)}
                <ButtonContainer>
                    <ActionButton onClick={handleOpenModal}>Subir Historia (Dueño)</ActionButton>
                </ButtonContainer>
                <Divider />
                <Title>Reseñas de Clientes</Title>
                <Form onSubmit={handleAddReview}>
                    <Subtitle>¡Deja tu opinión!</Subtitle>
                    <Input type="text" value={reviewName} onChange={e => setReviewName(e.target.value)} placeholder="Tu Nombre" required />
                    <Textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Escribe tu reseña..." required></Textarea>
                    <ActionButton type="submit">Enviar Reseña</ActionButton>
                </Form>
                {reviews.length === 0 ? (<EmptyStateText>Aún no hay reseñas.</EmptyStateText>)
                : (<ReviewsContainer>
                    {reviews.map(review => (
                        <ReviewCard key={review.id}>
                            <ReviewText>"{review.text}"</ReviewText>
                            <ReviewAuthor>- {review.name}</ReviewAuthor>
                        </ReviewCard>
                    ))}
                </ReviewsContainer>)}
            </ContentContainer>

            {isModalOpen && (
                <ModalBackdrop onClick={() => setIsModalOpen(false)}>
                    <ModalContent onClick={(e) => e.stopPropagation()}>
                        <h2 style={{marginTop: 0, fontFamily: "'Roboto Slab', serif", color: "#4a2e1d" }}>Subir Nueva Historia</h2>
                        <form onSubmit={handleUpload}>
                            <FileInputLabel htmlFor="before-image">Imagen "Antes":</FileInputLabel>
                            <FileInput type="file" id="before-image" accept="image/*" required onChange={(e) => setBeforeFile(e.target.files[0])} />
                            <FileInputLabel htmlFor="after-image">Imagen "Después":</FileInputLabel>
                            <FileInput type="file" id="after-image" accept="image/*" required onChange={(e) => setAfterFile(e.target.files[0])} />
                            <FileInputLabel htmlFor="description">Descripción:</FileInputLabel>
                            <TextInput type="text" id="description" placeholder="Ej: Restauración de botines" required onChange={(e) => setNewStoryDescription(e.target.value)} />
                            <ButtonGroup>
                                <button type="button" onClick={() => setIsModalOpen(false)} style={{padding: '0.5rem 1rem', borderRadius: '0.375rem', border: '1px solid #ccc', cursor: 'pointer'}}>Cancelar</button>
                                <ActionButton type="submit" disabled={uploading}>
                                    {uploading ? 'Subiendo...' : 'Publicar Historia'}
                                </ActionButton>
                            </ButtonGroup>
                        </form>
                    </ModalContent>
                </ModalBackdrop>
            )}
        </>
    );
};

export default GaleriaYResenas;

