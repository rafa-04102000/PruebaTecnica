import { Link } from "react-router-dom";
import { FaPlusCircle, FaListAlt, FaInfoCircle } from "react-icons/fa";

const Sidebar = () => {
  const SIDEBAR_LINKS = [
    {
      id: 1,
      path: "/",
      name: "Crear Publicación",
      icon: FaPlusCircle,
    },
    {
      id: 2,
      path: "/publicaciones",
      name: "Publicaciones",
      icon: FaListAlt,
    },
    {
      id: 3,
      path: "/sobremi",
      name: "Sobre mí",
      icon: FaInfoCircle,
    },
  ];

  return (
    <aside className="bg-[#AAAE8E] w-16 md:w-56 fixed left-0 top-0 z-10 h-screen pt-8 px-2 shadow-lg border-r border-[#828E82]">
      <ul className="mt-6 space-y-2">
        {SIDEBAR_LINKS.map((link) => (
          <li
            key={link.id}
            className="text-[#2f352f] font-semibold rounded-md py-2 px-5 hover:bg-[#828E82] hover:text-white transition-colors duration-200"
          >
            <Link
              to={link.path}
              className="flex justify-center md:justify-start items-center md:space-x-5"
            >
              <span className="text-xl">
                <link.icon />
              </span>

              <span className="text-xl hidden md:flex text-left">
                {link.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
