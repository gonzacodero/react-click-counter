import "./App.css";
import ReactLogo from "./imagenes/images.png";

function App() {
  return (
    <div className="App">
      <div className="react-logo-contenedor">
        <img className="REACT-logo" src={ReactLogo} alt="LOGO DE REACT" />
      </div>
      <div className="contenedor-principal"></div>
    </div>
  );
}

export default App;
