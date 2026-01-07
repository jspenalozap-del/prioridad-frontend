import axios from 'axios';

// Aquí React busca la dirección que anotaste en el archivo .env
const API_URL = process.env.REACT_APP_API_URL;

export const getSolicitudes = async () => {
  try {
    const response = await axios.get(`${API_URL}/solicitudes`);
    return response.data;
  } catch (error) {
    console.error("Error al traer datos:", error);
    return [];
  }
};

export const crearSolicitud = async (nuevaSolicitud) => {
  try {
    const response = await axios.post(`${API_URL}/solicitudes`, nuevaSolicitud);
    return response.data;
  } catch (error) {
    console.error("Error al crear:", error);
    throw error;
  }
};