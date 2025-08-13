import Cobertura from "./components/Cobertura/Cobertura"
import Contacto from "./components/Contacto/Contacto"
import CTA from "./components/CTA/CTA"
import Footer from "./components/Footer/Footer"
import Header from "./components/Header/Header"
import Rastreo from "./components/Rastreo/Rastreo"
import Servicios from "./components/Servicios/Servicios"

function App() {
  return (
    <>
      <Header/>
      <Servicios/>
      <Cobertura/>
      <Rastreo/>
      <Contacto/>
      <CTA/>
      <Footer/>
    </>
  )
}

export default App
