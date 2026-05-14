import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./Dashboard/templates/Layout";
import CrearPublicacion from "./Dashboard/components/CrearPublicacion";
import Publicaciones from "./Dashboard/components/Publicaciones";
import SobreMi from "./Dashboard/components/SobreMi";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<CrearPublicacion />} />
            <Route path="/publicaciones" element={<Publicaciones />} />
            <Route path="/sobremi" element={<SobreMi />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
