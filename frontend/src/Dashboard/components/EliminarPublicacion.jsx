import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import { FaExclamationTriangle, FaTimes, FaTrashAlt } from "react-icons/fa";
import { toast } from "sonner";
import { usePublicaciones } from "../../hooks/usePublicaciones";

const EliminarPublicacion = ({ id, itsOpen, handleClose, recargar }) => {
  const { eliminarPublicacion, loading } = usePublicaciones();

  const cerrarModal = () => {
    handleClose();
  };

  const handleEliminar = async () => {
    if (!id) {
      toast.error("Error", {
        description: "No se encontró el identificador de la publicación.",
      });
      return;
    }

    const respuesta = await eliminarPublicacion(id);

    if (respuesta) {
      toast.success("Publicación eliminada", {
        description:
          respuesta.message || "La publicación fue eliminada correctamente.",
      });

      cerrarModal();

      if (recargar) {
        recargar();
      }
    } else {
      toast.error("Error", {
        description: "No se pudo eliminar la publicación.",
      });
    }
  };

  return (
    <Dialog
      fullWidth
      maxWidth="sm"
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
      <div className="border-b border-red-200 bg-red-600 rounded-t-2xl">
        <DialogTitle>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <FaTrashAlt />
                Eliminar publicación
              </h2>
              <p className="text-sm text-white/80">
                Esta acción eliminará la publicación seleccionada.
              </p>
            </div>
            {/* 
            <button
              type="button"
              onClick={cerrarModal}
              className="cursor-pointer bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
            >
              <FaTimes />
            </button> */}
          </div>
        </DialogTitle>
      </div>

      <div className="p-6">
        <div className="bg-white border border-red-200 rounded-xl shadow-sm p-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 text-red-600 rounded-full p-4">
              <FaExclamationTriangle className="text-4xl" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-[#2f352f] mb-3">
            ¿Está seguro de que desea eliminar esta publicación?
          </h1>

          <p className="text-gray-600">
            Una vez eliminada, no podrá visualizarse en el listado de
            publicaciones.
          </p>
        </div>
      </div>

      <DialogActions>
        <div className="w-full flex justify-end gap-3 px-4 pb-4">
          <button
            type="button"
            onClick={cerrarModal}
            className="cursor-pointer flex items-center gap-2 px-5 py-2 rounded-lg border border-[#828E82] text-[#2f352f] font-semibold hover:bg-[#AAAE8E] transition-colors"
          >
            <FaTimes />
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleEliminar}
            disabled={loading}
            className="cursor-pointer flex items-center gap-2 px-5 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FaTrashAlt />
            {loading ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </DialogActions>
    </Dialog>
  );
};

export default EliminarPublicacion;
