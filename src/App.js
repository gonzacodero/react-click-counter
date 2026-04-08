import "./App.css";
import Boton from "./componentes/Boton";
import Contador from "./componentes/Contador";
import ReactLogo from "./imagenes/images.png";
import { useState } from "react";

function App() {
  const [numClics, setNumClics] = useState(0);

  const manejarClic = () => {
    setNumClics(numClics + 1);
  };

  const reiniciarContador = () => {
    setNumClics(0);
  };

  return (
    <div className="App">
      <div className="react-logo-contenedor">
        <img className="REACT-logo" src={ReactLogo} alt="LOGO DE REACT" />
      </div>
      <div className="contenedor-principal"></div>
      <Contador numClics={numClics} />
      <Boton texto="Clic" esBotonDeClic={true} manejarClic={manejarClic} />
      <Boton
        texto="Reiniciar"
        esBotonDeClic={false}
        manejarClic={reiniciarContador}
      />
    </div>
  );
}

export default App;
