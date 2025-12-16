import React from "react";
import "./App.css";

import ListaProdutos from "./components/repeticao/ListaProdutos";
import ListaAlunos from "./components/repeticao/ListaAlunos";
import Familia from "./components/basicos/Familia";
import FamiliaMembro from "./components/basicos/FamiliaMembro";
import Card from "./components/layout/Card";
import Primeiro from "./components/basicos/Primeiro";
import ComParametro from "./components/basicos/ComParametro";
import Fragmento from "./components/basicos/Fragmento";
import Aleatorio from "./components/basicos/Aleatorio";

export default () => (
  <div className="App">
    <h1>Fundamentos React</h1>
    <div className="Cards">
      <Card titulo="#07 - Repetição" color="#7a1c93ff">
        <ListaProdutos ></ListaProdutos>
      </Card>
      <Card titulo="#06 - Repetição" color="#e4f040ff">
        <ListaAlunos ></ListaAlunos>
      </Card>
      <Card titulo="#05 - Componente com Filhos" color="#40c7f0">
        <Familia sobrenome="Silva">
          <FamiliaMembro nome="Pedro"> </FamiliaMembro>
          <FamiliaMembro nome="Ana"> </FamiliaMembro>
          <FamiliaMembro nome="Gustavo"> </FamiliaMembro>
        </Familia>
      </Card>
      <Card titulo="#04 - Desafio Aleatório" color="#FA6900">
        <Aleatorio min={1} max={50} />
      </Card>
      <Card titulo="#03 - Fragmento" color="#E94C6F">
        <Fragmento />
      </Card>
      <Card titulo="#02 - Com Parâmetro" color="#E8B71A">
        <ComParametro titulo="Situação do Aluno" nome="Ricardo" nota={9.2} />
      </Card>
      <Card titulo="#01 - Primeiro Componente" color="#588C73">
        <Primeiro />
      </Card>
    </div>
  </div>
);
