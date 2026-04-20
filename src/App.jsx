import React from "react"
import { Routes, Route } from "react-router-dom"
import PlantillaRedSocialPage from "./pages/PlantillaRedSocialPage"
import LoginPage from "./pages/LoginPage"
import RegistroPage from "./pages/RegistroPage"
import PerfilPage from "./pages/PerfilPage"
import GruposPage from "./pages/GruposPage"
import ConfiguracionPage from "./pages/ConfiguracionPage"
import ChatPage from "./pages/ChatPage"
import Login from "./Componentes/Login"

function App() {
  return (
    <Routes>
      {/* He puesto el Login como ruta principal "/" para que lo veas apenas abras la página */}
      <Route path="/" element={<Login />} /> 
      
      {/* La red social ahora estará en /home */}
      <Route path="/home" element={<PlantillaRedSocialPage />} />
      
      <Route path="/registro" element={<RegistroPage />} />
      <Route path="/perfil" element={<PerfilPage />} />
      <Route path="/grupos" element={<GruposPage />} />
      <Route path="/configuracion" element={<ConfiguracionPage />} />
      <Route path="/chat" element={<ChatPage />} />
    </Routes>
  )
}

export default App