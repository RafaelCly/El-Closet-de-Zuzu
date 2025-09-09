import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/header/Header.jsx'
import Inicio from './Components/main/inicio/Inicio.jsx'
import Nosotros from './Components/main/nosotros/Nosotros.jsx'
import ComoTrabajamos from './Components/main/comoTrabajamos/ComoTrabajamos.jsx'
import Catalogo from './Components/main/comoTrabajamos/catalogo/Catalogo.jsx'

function App() {
  return (
    <>
      <Header />
      <Inicio id="inicio" />
      <Nosotros id="nosotros" />
      <ComoTrabajamos id="comoTrabajamos" />
      <Catalogo id="catalogo" />
    </>
  )
}

export default App
