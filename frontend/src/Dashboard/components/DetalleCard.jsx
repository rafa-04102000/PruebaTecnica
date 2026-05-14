import { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import {
  FaCalendarAlt,
  FaTimes,
  FaUser,
  FaInfoCircle,
  FaEye,
} from "react-icons/fa";
import { toast } from "sonner";
import { usePublicaciones } from "../../hooks/usePublicaciones";

const DetalleCard = ({ id, itsOpen, handleClose }) => {
  const { obtenerPublicacionPorId, loading } = usePublicaciones();
  const [publicacion, setPublicacion] = useState(null);

  const cargarDetalle = async () => {
    if (!id) return;

    const data = await obtenerPublicacionPorId(id);

    if (data) {
      setPublicacion(data);
    } else {
      toast.error("Error", {
        description: "No se pudo cargar el detalle de la publicación.",
      });
    }
  };

  useEffect(() => {
    if (itsOpen) {
      cargarDetalle();
    }
  }, [itsOpen, id]);

  const formatearFecha = (fecha) => {
    if (!fecha) return "Sin fecha";

    return new Date(fecha).toLocaleDateString("es-GT", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const cerrarModal = () => {
    // setPublicacion(null);
    handleClose();
  };

  return (
    <Dialog
      fullWidth
      maxWidth="md"
      open={itsOpen}
      onClose={cerrarModal}
      sx={{
        "& .MuiDialog-paper": {
          backgroundColor: "#F9FAFB",
          borderRadius: "16px",
          maxHeight: "90vh",
        },
      }}
    >
      <div className="border-b border-[#AAAE8E] bg-[#828E82] rounded-t-2xl">
        <DialogTitle>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <FaEye />
                Detalle de publicación
              </h2>
              <p className="text-sm text-[#F9FAFB]/80">
                Información completa del registro
              </p>
            </div>

            <button
              type="button"
              onClick={cerrarModal}
              className="cursor-pointer bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
            >
              <FaTimes />
            </button>
          </div>
        </DialogTitle>
      </div>

      <div className="p-6">
        {loading && (
          <div className="bg-white border border-[#AAAE8E] rounded-xl p-6 text-center">
            <p className="text-[#2f352f] font-semibold">
              Cargando detalle de la publicación...
            </p>
          </div>
        )}

        {!loading && publicacion && (
          <div className="bg-white border border-[#AAAE8E] rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start gap-4 mb-5">
              <div>
                <h1 className="text-3xl font-bold text-[#2f352f] mb-2">
                  {publicacion.titulo}
                </h1>

                <span
                  className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${
                    publicacion.estado === "Activo"
                      ? "bg-[#AAAE8E] text-[#2f352f]"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {publicacion.estado}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 bg-[#AAAE8E]/20 rounded-lg p-4">
                <FaUser className="text-[#828E82] text-xl" />
                <div>
                  <p className="text-sm text-gray-500">Autor</p>
                  <p className="font-semibold text-[#2f352f]">
                    {publicacion.autor}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#AAAE8E]/20 rounded-lg p-4">
                <FaCalendarAlt className="text-[#828E82] text-xl" />
                <div>
                  <p className="text-sm text-gray-500">Fecha de creación</p>
                  <p className="font-semibold text-[#2f352f]">
                    {formatearFecha(
                      publicacion.fechaCreacion || publicacion.createdAt,
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F9FAFB] border border-[#AAAE8E]/60 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <FaInfoCircle className="text-[#828E82]" />
                <h3 className="text-lg font-bold text-[#2f352f]">
                  Descripción
                </h3>
              </div>

              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {publicacion.descripcion}
              </p>
            </div>
          </div>
        )}

        {!loading && !publicacion && (
          <div className="bg-white border border-[#AAAE8E] rounded-xl p-6 text-center">
            <p className="text-gray-600">No hay información para mostrar.</p>
          </div>
        )}
      </div>

      {/* <DialogActions>
        <div className="w-full flex justify-end px-4 pb-4">
          <button
            type="button"
            onClick={cerrarModal}
            className="cursor-pointer flex items-center gap-2 px-5 py-2 rounded-lg bg-[#828E82] text-white font-semibold hover:bg-[#6f7a6f] transition-colors"
          >
            <FaTimes />
            Cerrar
          </button>
        </div>
      </DialogActions> */}
    </Dialog>
  );
};

export default DetalleCard;
