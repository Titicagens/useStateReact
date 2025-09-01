import { useState } from "react";
import "./App.css";

function App() {
  var nome = "Willian";

  const [name, setName] = useState();
  const [sobrenome, setSobrenome] = useState();

  function mudarNome(event) {
    nome = event.target.value;
    setName(event.target.value);
  }

  function mudarSobrenome(event) {

    setSobrenome(event.target.value);
  }

  return (
    <>
      <p>Informe seu nome:</p>
      <input onChange={mudarNome} />
      <input onChange={mudarSobrenome} />

      <p>{nome}</p>
      <p>{sobrenome}</p>
      <p>Agora via useState : {name}</p>
      <p>Agora via useState : {sobrenome}</p>
    </>
  );
}

export default App;
