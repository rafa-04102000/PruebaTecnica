import { useState } from "react";
import {
  FaEdit,
  FaTrashAlt,
  FaEye,
  FaUser,
  FaCalendarAlt,
} from "react-icons/fa";
import DetalleCard from "./DetalleCard";
import EditarPublicacion from "./EditarPublicacion";
import EliminarPublicacion from "./EliminarPublicacion";

const CardPublicacion = ({ publicacion, recargar }) => {
  const { _id, titulo, descripcion, autor, estado, fechaCreacion, createdAt } =
    publicacion;

  const [ver, setVer] = useState(false);
  const [editar, setEditar] = useState(false);
  const [eliminar, setEliminar] = useState(false);

  const handleOpenVer = () => {
    setVer(true);
  };

  const handleCloseVer = () => {
    setVer(false);
  };

  const handleOpenEditar = () => {
    setEditar(true);
  };

  const handleCloseEditar = () => {
    setEditar(false);
  };

  const handleOpenEliminar = () => {
    setEliminar(true);
  };

  const handleCloseEliminar = () => {
    setEliminar(false);
  };

  const fechaMostrar = fechaCreacion || createdAt;

  const formatearFecha = (fecha) => {
    if (!fecha) return "Sin fecha";

    return new Date(fecha).toLocaleDateString("es-GT", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      <div className="bg-white border border-[#AAAE8E] rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 p-5 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-3 mb-3">
            <h2 className="text-xl font-bold text-[#2f352f] line-clamp-2">
              {titulo}
            </h2>

            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                estado === "Activo"
                  ? "bg-[#AAAE8E] text-[#2f352f]"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {estado}
            </span>
          </div>

          {/* <p className="text-gray-700 text-sm mb-4 line-clamp-3">
            {descripcion}
          </p> */}

          <div className="space-y-2 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <FaUser className="text-[#828E82]" />
              <span>{autor}</span>
            </p>

            <p className="flex items-center gap-2">
              <FaCalendarAlt className="text-[#828E82]" />
              <span>{formatearFecha(fechaMostrar)}</span>
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-5 pt-4 border-t border-[#AAAE8E]/50">
          <button
            type="button"
            className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-[#AAAE8E] text-[#2f352f] hover:bg-[#9ca17f] transition-colors"
            onClick={handleOpenVer}
          >
            <FaEye />
            Ver
          </button>

          <button
            type="button"
            className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-[#828E82] text-white hover:bg-[#6f7a6f] transition-colors"
            onClick={handleOpenEditar}
          >
            <FaEdit />
            Editar
          </button>

          <button
            type="button"
            className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
            onClick={handleOpenEliminar}
          >
            <FaTrashAlt />
            Eliminar
          </button>
        </div>
      </div>
      <DetalleCard id={_id} itsOpen={ver} handleClose={handleCloseVer} />
      <EditarPublicacion
        publicacion={publicacion}
        itsOpen={editar}
        handleClose={handleCloseEditar}
        recargar={recargar}
      />
      <EliminarPublicacion
        id={_id}
        itsOpen={eliminar}
        handleClose={handleCloseEliminar}
        recargar={recargar}
      />
    </>
  );
};

export default CardPublicacion;
