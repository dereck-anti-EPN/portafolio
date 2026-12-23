import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./codigo/Navbar";
import Principal from "./codigo/Principal";
import Proyectos from "./codigo/Proyectos";
import Footer from "./codigo/Footer";
import Login from "./Login"
import Registro from "./Registro"
import Dashboard from "./Dashboard"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Principal />
              <Proyectos />
              <Footer />
            </>
          }
        />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;