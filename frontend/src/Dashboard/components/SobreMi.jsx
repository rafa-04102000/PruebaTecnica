import Portafolio1 from "/P1.jpeg";
import Portafolio2 from "/P2.jpeg";
import Portafolio3 from "/P3.jpeg";
import Portafolio4 from "/P4.JPG";
import Portafolio5 from "/P5.JPG";
import Portafolio6 from "/P6.png";
import Tux from "/Tux.png";

import {
  FaGithub,
  FaLinux,
  FaCode,
  FaServer,
  FaGraduationCap,
  FaChalkboardTeacher,
  FaNetworkWired,
  FaExternalLinkAlt,
} from "react-icons/fa";

const SobreMi = () => {
  const imagenesPortafolio = [
    Portafolio1,
    Portafolio2,
    Portafolio3,
    Portafolio4,
    Portafolio5,
    Portafolio6,
  ];

  return (
    <div className="flex-1 p-6">
      {/* Encabezado */}
      <section className="bg-white border border-[#AAAE8E] rounded-2xl shadow-md overflow-hidden mb-6">
        <div className="bg-[#828E82] p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="bg-white/90 rounded-full p-4 shadow-md">
            <img
              src={Tux}
              alt="Tux Linux"
              className="w-28 h-28 object-contain"
            />
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Tobías Rafael Zamora Santos
            </h1>

            <p className="text-[#F9FAFB]/90 text-lg max-w-3xl">
              Interesado por la tecnología, el desarrollo web, Linux, la
              automatización y el aprendizaje constante.
            </p>

            <a
              href="https://github.com/rafa-04102000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-4 bg-[#AAAE8E] text-[#2f352f] font-semibold px-4 py-2 rounded-lg hover:bg-[#9ca17f] transition-colors"
            >
              <FaGithub />
              Ver GitHub
              <FaExternalLinkAlt className="text-xs" />
            </a>
          </div>
        </div>
      </section>

      {/* Descripción */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="xl:col-span-2 bg-white border border-[#AAAE8E] rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-[#2f352f] mb-4 flex items-center gap-2">
            <FaCode className="text-[#828E82]" />
            Perfil profesional
          </h2>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Soy un desarrollador apasionado por la tecnología y el desarrollo
              web. A lo largo de mis estudios en la Universidad de San Carlos de
              Guatemala he aprendido diferentes lenguajes, herramientas y
              enfoques de programación. Aunque muchas tecnologías se ven de
              forma rápida durante la carrera, considero que he fortalecido una
              base sólida de lógica para programar, resolver problemas y
              adaptarme a nuevos entornos.
            </p>

            <p>
              He culminado los cursos de la carrera, por lo que tengo pendiente
              únicamente iniciar mi proceso de graduación, ya sea por medio de
              EPS o tesis. Este proceso lo estaré iniciando a principios de
              julio o agosto, como parte de la etapa final de mi formación
              universitaria.
            </p>

            <p>
              Actualmente me interesa mucho aprender sobre procesos de
              integración y despliegue continuo, conocidos como CI/CD. Aunque
              todavía sigo profundizando en el tema, me parece una parte muy
              importante del desarrollo moderno, especialmente para automatizar
              pruebas, despliegues y mejorar la calidad de los proyectos.
            </p>

            <p>
              Utilizo Linux para realizar mis proyectos, ya que me permite tener
              mayor control sobre mi entorno de desarrollo, trabajar con
              herramientas de consola y acercarme más a tecnologías usadas en
              servidores, DevOps y desarrollo backend.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#AAAE8E] rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-[#2f352f] mb-4 flex items-center gap-2">
            <FaLinux className="text-[#828E82]" />
            Tecnologías de interés
          </h2>

          <div className="space-y-3">
            <div className="bg-[#AAAE8E]/20 rounded-xl p-4">
              <p className="font-bold text-[#2f352f]">Desarrollo web</p>
              <p className="text-sm text-gray-600">
                Frontend, backend, APIs y bases de datos.
              </p>
            </div>

            <div className="bg-[#AAAE8E]/20 rounded-xl p-4">
              <p className="font-bold text-[#2f352f]">Linux</p>
              <p className="text-sm text-gray-600">
                Entorno principal para proyectos y aprendizaje técnico.
              </p>
            </div>

            <div className="bg-[#AAAE8E]/20 rounded-xl p-4">
              <p className="font-bold text-[#2f352f]">CI/CD</p>
              <p className="text-sm text-gray-600">
                Automatización, despliegues y mejora continua.
              </p>
            </div>

            <div className="bg-[#AAAE8E]/20 rounded-xl p-4">
              <p className="font-bold text-[#2f352f]">Backend y APIs</p>
              <p className="text-sm text-gray-600">
                Creación de servicios, documentación con Swagger y conexión con
                bases de datos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experiencias */}
      <section className="bg-white border border-[#AAAE8E] rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="text-2xl font-bold text-[#2f352f] mb-5 flex items-center gap-2">
          <FaNetworkWired className="text-[#828E82]" />
          Experiencias destacadas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="border border-[#AAAE8E]/70 rounded-xl p-5 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-[#2f352f] mb-2">
              COECYS 2025
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Fui encargado de las visitas técnicas para los Congresos de
              Estudiantes de Ciencias y Sistemas —COECYS— en el año 2025. Esta
              experiencia me permitió conocer de cerca sistemas reales usados en
              instituciones y empresas importantes.
            </p>
          </div>

          <div className="border border-[#AAAE8E]/70 rounded-xl p-5 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-[#2f352f] mb-2">
              Visitas técnicas
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Participé en visitas a la Comisión Portuaria Nacional, INDE, AMM y
              Bayern de la Roosevelt. En estas actividades se abordaron temas
              relacionados con sistemas institucionales, SCADA, servidores, data
              centers y automatización.
            </p>
          </div>

          <div className="border border-[#AAAE8E]/70 rounded-xl p-5 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-[#2f352f] mb-2">
              Auxiliar académico
            </h3>
            <p className="text-gray-700 leading-relaxed">
              En 2026 fui asignado como auxiliar del curso Introducción a la
              Programación y Computación 2. Durante esta etapa apoyé en la
              enseñanza del ecosistema .NET, creación de APIs, documentación con
              Swagger y desarrollo frontend con Razor Pages. Además, reforcé
              temas relacionados con estructuras de datos abstractas —TDAs—,
              incluyendo listas enlazadas simples y dobles, listas circulares
              simples y dobles, colas y pilas.
            </p>
          </div>

          <div className="border border-[#AAAE8E]/70 rounded-xl p-5 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-[#2f352f] mb-2">
              Formación técnica
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Soy egresado de KINAL, en zona 7 de Guatemala, donde cursé mi
              diversificado y obtuve formación como Perito en Computación y
              Bachiller en Ciencias y Letras.
            </p>
          </div>
        </div>
      </section>

      {/* Formación e intereses */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-[#AAAE8E] rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-[#2f352f] mb-4 flex items-center gap-2">
            <FaGraduationCap className="text-[#828E82]" />
            Formación
          </h2>

          <ul className="space-y-3 text-gray-700">
            <li className="bg-[#AAAE8E]/20 rounded-lg p-4">
              Universidad de San Carlos de Guatemala
            </li>
            <li className="bg-[#AAAE8E]/20 rounded-lg p-4">
              KINAL — Perito en Computación
            </li>
            <li className="bg-[#AAAE8E]/20 rounded-lg p-4">
              KINAL — Bachiller en Ciencias y Letras
            </li>
            <li className="bg-[#AAAE8E]/20 rounded-lg p-4">
              Cursos universitarios culminados — pendiente proceso de graduación
              por EPS o tesis
            </li>
          </ul>
        </div>

        <div className="bg-white border border-[#AAAE8E] rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-[#2f352f] mb-4 flex items-center gap-2">
            <FaChalkboardTeacher className="text-[#828E82]" />
            Áreas que me motivan
          </h2>

          <ul className="space-y-3 text-gray-700">
            <li className="bg-[#AAAE8E]/20 rounded-lg p-4">
              Desarrollo de APIs y servicios backend.
            </li>
            <li className="bg-[#AAAE8E]/20 rounded-lg p-4">
              Automatización de procesos con CI/CD.
            </li>
            <li className="bg-[#AAAE8E]/20 rounded-lg p-4">
              Administración de entornos Linux.
            </li>
            <li className="bg-[#AAAE8E]/20 rounded-lg p-4">
              Aprendizaje continuo de nuevas tecnologías.
            </li>
          </ul>
        </div>
      </section>

      {/* Portafolio / imágenes */}
      <section className="bg-white border border-[#AAAE8E] rounded-2xl shadow-sm p-6">
        <h2 className="text-2xl font-bold text-[#2f352f] mb-4 flex items-center gap-2">
          <FaServer className="text-[#828E82]" />
          Galería
        </h2>

        <p className="text-gray-600 mb-5">
          Algunas imágenes relacionadas con mi perfil, proyectos y experiencia
          tecnológica.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {imagenesPortafolio.map((imagen, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden border border-[#AAAE8E] shadow-sm hover:shadow-md transition-shadow bg-[#F9FAFB]"
            >
              <img
                src={imagen}
                alt={`Portafolio ${index + 1}`}
                className="w-full h-56 object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SobreMi;
