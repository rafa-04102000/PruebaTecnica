import { useState } from 'react';
import axios from 'axios';
import API_URL from '../config/api';

export function usePublicaciones() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const obtenerPublicaciones = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${API_URL}/publicaciones`);
      return response.data;
    } catch (error) {
      setError(
        error.response?.data?.message || 'Error al obtener las publicaciones',
      );
      return [];
    } finally {
      setLoading(false);
    }
  };

  const obtenerPublicacionPorId = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${API_URL}/publicaciones/${id}`);
      return response.data;
    } catch (error) {
      setError(
        error.response?.data?.message || 'Error al obtener la publicación',
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  const crearPublicacion = async (publicacion) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        `${API_URL}/publicaciones`,
        publicacion,
      );

      return response.data;
    } catch (error) {
      setError(
        error.response?.data?.message || 'Error al crear la publicación',
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  const actualizarPublicacion = async (id, publicacion) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.patch(
        `${API_URL}/publicaciones/${id}`,
        publicacion,
      );

      return response.data;
    } catch (error) {
      setError(
        error.response?.data?.message || 'Error al actualizar la publicación',
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  const eliminarPublicacion = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.delete(`${API_URL}/publicaciones/${id}`);
      return response.data;
    } catch (error) {
      setError(
        error.response?.data?.message || 'Error al eliminar la publicación',
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    obtenerPublicaciones,
    obtenerPublicacionPorId,
    crearPublicacion,
    actualizarPublicacion,
    eliminarPublicacion,
  };
}