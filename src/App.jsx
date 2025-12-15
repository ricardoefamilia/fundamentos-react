import "./App.css";
import Card from "./components/layout/Card";
import Primeiro from "./components/basicos/Primeiro";
import ComParametro from "./components/basicos/ComParametro";
import Fragmento from "./components/basicos/Fragmento";
import Aleatorio from "./components/basicos/Aleatorio";

export default () => (
  <div id="App">
    <h1>Fundamentos React</h1>
    <div className="Cards">
      <Card titulo="Primeiro Componente">
        <Primeiro />
      </Card>
      <Card titulo="Desafio Aleatório">
        <Aleatorio min={1} max={50} />
      </Card>
      <Card titulo="Fragmento">
        <Fragmento />
      </Card>
      <Card titulo="Com Parâmetro">
        <ComParametro titulo="Situação do Aluno" nome="Ricardo" nota={9.2} />
      </Card>
    </div>
  </div>
);
