import { BrowserRouter, Routes , Route } from "react-router";
import Inicio from "./pages/inicio";
import Login from "./pages/login";
import Cadastro from "./pages/cadastro";

export default function Navegacao(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Cadastro />} />

        </Routes>
        </BrowserRouter>
    )
}