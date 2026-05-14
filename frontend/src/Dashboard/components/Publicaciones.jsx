import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { toast } from "sonner";
import { usePublicaciones } from "../../hooks/usePublicaciones";
import CardPublicacion from "./CardPublicacion";

import "./css/Loader.css";

const Publicaciones = () => {
  const { obtenerPublicaciones, loading } = usePublicaciones();

  const [publicaciones, setPublicaciones] = useState([]);
  const [publicacionesFiltradas, setPublicacionesFiltradas] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const cargarPublicaciones = async () => {
    const data = await obtenerPublicaciones();

    if (data) {
      setPublicaciones(data);
      setPublicacionesFiltradas(data);
    } else {
      toast.error("Error", {
        description: "No se pudieron cargar las publicaciones.",
      });
    }
  };

  useEffect(() => {
    cargarPublicaciones();
  }, []);

  const handleBusqueda = (e) => {
    const valor = e.target.value;
    setBusqueda(valor);

    if (valor.trim() === "") {
      setPublicacionesFiltradas(publicaciones);
      return;
    }

    const publicacionesEncontradas = publicaciones.filter((publicacion) =>
      publicacion.titulo.toLowerCase().includes(valor.toLowerCase()),
    );

    setPublicacionesFiltradas(publicacionesEncontradas);
  };

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#2f352f] mb-2">
          Publicaciones
        </h1>

        <p className="text-gray-600">Publicaciones registradas.</p>
      </div>

      <div className="bg-white border border-[#AAAE8E] rounded-xl shadow-sm p-4 mb-6">
        <label className="block text-sm font-semibold text-[#2f352f] mb-2">
          Buscar publicación por título
        </label>

        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#828E82]" />

          <input
            type="text"
            value={busqueda}
            onChange={handleBusqueda}
            placeholder="Buscar por título..."
            className="w-full border border-[#AAAE8E] rounded-lg pl-11 pr-4 py-2 outline-none focus:ring-2 focus:ring-[#828E82]"
          />
        </div>
      </div>

      {loading && (
        <div className="mt-16 flex items-center justify-center">
          {/* quite el backround bg-[#828E82] */}
          <div className="flex flex-col items-center    p-8 rounded-lg shadow-2xl w-10/12 ">
            <div className="flex w-full py-3  rounded-lg text-[#AAAE8E] font-bold gap-2 justify-center items-center">
              <div className="lds-ripple">
                <div></div>
                <div></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!loading && publicacionesFiltradas.length === 0 && (
        <div className="bg-white border border-[#AAAE8E] rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-[#2f352f] mb-2">
            No se encontraron publicaciones
          </h2>
          <p className="text-gray-600">
            Intenta buscar con otro título o crea una nueva publicación.
          </p>
        </div>
      )}

      {!loading && publicacionesFiltradas.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {publicacionesFiltradas.map((publicacion) => (
            <CardPublicacion
              key={publicacion._id}
              publicacion={publicacion}
              recargar={cargarPublicaciones}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Publicaciones;
