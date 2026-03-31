function App() {

  // 1 - variables
  const name: string = "Lucas";
  const age: number = 19;
  const isWorking: boolean = true;

  return (
    <div className="App">
      <h1>TypeScript com React</h1>
      <h2>Olá {name}</h2>
      <p>Idade: {age}</p>
      {isWorking ? 
        <p>Está trabalhando</p> : <p>Não está trabalhando</p>
      }    
    </div>
  );
}

export default App;
