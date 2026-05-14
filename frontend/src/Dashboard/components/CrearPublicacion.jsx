import { useState } from "react";
import { toast } from "sonner";
import { usePublicaciones } from "../../hooks/usePublicaciones";

const CrearPublicacion = () => {
  const { crearPublicacion, loading } = usePublicaciones();

  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    autor: "",
    estado: "Activo",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const limpiarFormulario = () => {
    setFormData({
      titulo: "",
      descripcion: "",
      autor: "",
      estado: "Activo",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.titulo || !formData.descripcion || !formData.autor) {
      toast.error("Campos incompletos", {
        description: "Por favor complete título, descripción y autor.",
      });
      return;
    }

    const respuesta = await crearPublicacion(formData);

    if (respuesta) {
      toast.success("Publicación creada", {
        description:
          respuesta.message || "La publicación fue creada correctamente.",
      });

      limpiarFormulario();
    } else {
      toast.error("Error", {
        description: "No se pudo crear la publicación.",
      });
    }
  };

  return (
    <div className="flex-1 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6 border border-[#AAAE8E]">
        <h1 className="text-3xl font-bold mb-2 text-[#2f352f]">
          Crear Publicación
        </h1>

        <p className="text-gray-600 mb-6">
          Complete el formulario para registrar una nueva publicación.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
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
              className="w-full border border-[#AAAE8E] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#828E82]"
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
              className="w-full border border-[#AAAE8E] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#828E82] resize-none"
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
              className="w-full border border-[#AAAE8E] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#828E82]"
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

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={limpiarFormulario}
              className="cursor-pointer px-5 py-2 rounded-lg border border-[#828E82] text-[#2f352f] font-semibold hover:bg-[#AAAE8E] transition-colors"
            >
              Limpiar
            </button>

            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer px-5 py-2 rounded-lg bg-[#828E82] text-white font-semibold hover:bg-[#6f7a6f] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Guardando..." : "Crear publicación"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CrearPublicacion;
