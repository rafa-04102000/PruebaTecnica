import Logo from "/Gato.jpeg";

const Header = () => {
  return (
    <header className="flex justify-center items-center p-4 shadow-md border-b border-[#828E82] bg-[#828E82]">
      <div className="flex items-center space-x-4">
        <div className="flex justify-center items-center">
          <img
            src={Logo}
            alt="Logo"
            className="w-16 md:w-20 rounded-md bg-[#AAAE8E] p-1 shadow-sm"
          />
        </div>

        <h1 className="text-4xl md:text-7xl flex items-center">
          <span className="text-white font-bold">Prueba</span>
          <span className="text-[#AAAE8E] font-bold ml-2">Tecnica</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
