import { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import { FaEdit, FaSave, FaTimes } from "react-icons/fa";
import { toast } from "sonner";
import { usePublicaciones } from "../../hooks/usePublicaciones";

const EditarPublicacion = ({ publicacion, itsOpen, handleClose, recargar }) => {
  const { actualizarPublicacion, loading } = usePublicaciones();

  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    autor: "",
    estado: "Activo",
  });

  useEffect(() => {
    if (itsOpen && publicacion) {
      setFormData({
        titulo: publicacion.titulo || "",
        descripcion: publicacion.descripcion || "",
        autor: publicacion.autor || "",
        estado: publicacion.estado || "Activo",
      });
    }
  }, [itsOpen, publicacion]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const cerrarModal = () => {
    setFormData({
      titulo: "",
      descripcion: "",
      autor: "",
      estado: "Activo",
    });

    handleClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.titulo || !formData.descripcion || !formData.autor) {
      toast.error("Campos incompletos", {
        description: "Debe completar título, descripción y autor.",
      });
      return;
    }

    if (!publicacion?._id) {
      toast.error("Error", {
        description: "No se encontró el identificador de la publicación.",
      });
      return;
    }

    const respuesta = await actualizarPublicacion(publicacion._id, formData);

    if (respuesta) {
      toast.success("Publicación actualizada", {
        description:
          respuesta.message || "La publicación fue actualizada correctamente.",
      });

      cerrarModal();

      if (recargar) {
        recargar();
      }
    } else {
      toast.error("Error", {
        description: "No se pudo actualizar la publicación.",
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
      <div className="border-b border-[#AAAE8E] bg-[#828E82] rounded-t-2xl">
        <DialogTitle>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <FaEdit />
                Editar publicación
              </h2>
              <p className="text-sm text-[#F9FAFB]/80">
                Modifique la información de la publicación seleccionada
              </p>
            </div>

            {/* <button
              type="button"
              onClick={cerrarModal}
              className="cursor-pointer bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
            >
              <FaTimes />
            </button> */}
          </div>
        </DialogTitle>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#2f352f] mb-1">
              Título
            </label>
            <input
              type="text"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              placeholder="Ingrese el título"
              className="w-full border border-[#AAAE8E] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#828E82] bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2f352f] mb-1">
              Descripción
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Ingrese la descripción"
              rows="4"
              className="w-full border border-[#AAAE8E] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#828E82] bg-white resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2f352f] mb-1">
              Autor
            </label>
            <input
              type="text"
              name="autor"
              value={formData.autor}
              onChange={handleChange}
              placeholder="Ingrese el autor"
              className="w-full border border-[#AAAE8E] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#828E82] bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2f352f] mb-1">
              Estado
            </label>
            <select
              name="estado"
              value={formData.estado}
              onChange={handleChange}
              className="w-full border border-[#AAAE8E] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#828E82] bg-white"
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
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
              type="submit"
              disabled={loading}
              className="cursor-pointer flex items-center gap-2 px-5 py-2 rounded-lg bg-[#828E82] text-white font-semibold hover:bg-[#6f7a6f] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <FaSave />
              {loading ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditarPublicacion;
