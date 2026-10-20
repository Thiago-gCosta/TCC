
import { useEffect } from "react";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Home from "./telas/Home";
import Login from "./telas/Login";
import Cadastro from "./telas/Cadastro";
import Principal from "./telas/Principal";
import HistoricoFavoritos from "./telas/HistoricoFavoritos";
import Perfil from "./telas/perfil";
import Repositorio from "./telas/Repositorio";

import RotaProtegida from "./componentes/RotaProtegida";

import {
    obterPerfilVisao,
    aplicarAcessibilidade
} from "./servicos/auth";

import "./estilos/global.css";

function App() {
    useEffect(() => {
        aplicarAcessibilidade(obterPerfilVisao());
    }, []);

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Home />}
                />
                <Route path="/repositorio" element={<Repositorio />} />
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Cadastro />}
                />

                <Route element={<RotaProtegida />}>
                    <Route
                        path="/principal"
                        element={<Principal />}
                    />

                    <Route
                        path="/historico"
                        element={<HistoricoFavoritos />}
                    />

                    <Route
                        path="/perfil"
                        element={<Perfil />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
